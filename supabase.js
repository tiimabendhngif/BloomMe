
const SUPABASE_URL =
    "https://tbnperozrzkohnbrbfhz.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_mdG9ZnXI4WQIZ-MLy4szUQ_Jy076zUI";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const BUCKET_NAME = "BloomMe";

async function connectSupabase() {

    const { data, error } = await db.auth.getSession();

    if (error) {
        throw error;
    }

    if (data.session) {
        return data.session.user;
    }

    const result = await db.auth.signInAnonymously();

    if (result.error) {
        throw result.error;
    }

    console.log("Supabase connected successfully");

    return result.data.user;
}

async function uploadMedia(file, userId, giftId, name) {

    if (!file) return null;

    if (file.size > 20 * 1024 * 1024) {
        throw new Error("Maximum file size: 20 MB");
    }

    const path = `${userId}/${giftId}/${name}`;

    const { data, error } = await db.storage
        .from(BUCKET_NAME)
        .upload(path, file, {
            contentType: file.type || "application/octet-stream",
            upsert: false
        });

    if (error) {
        throw error;
    }

    return data.path;
}


async function saveGiftOnline(gift) {

    const user = await connectSupabase();

    const giftId = crypto.randomUUID();

    const videoPath = await uploadMedia(
        gift.video, user.id, giftId, "video"
    );

    const audioPath = await uploadMedia(
        gift.audio, user.id, giftId, "audio"
    );

    const musicPath = await uploadMedia(
        gift.music, user.id, giftId, "music"
    );

    const photoPaths = [];

    for (let i = 0; i < gift.photos.length; i++) {

        const path = await uploadMedia(
            gift.photos[i],
            user.id,
            giftId,
            "photo-" + i
        );

        photoPaths.push(path);
    }

    const { error } = await db
        .from("gifts")
        .insert({
            id: giftId,
            owner_id: user.id,
            recipient: gift.recipient,
            sender: gift.sender,
            message: gift.message,
            type: gift.type,
            theme: gift.theme,
            bouquet: gift.bouquet,
            video_path: videoPath,
            audio_path: audioPath,
            photo_paths: photoPaths,
            music_path: musicPath,
            duration: gift.duration,
            lang: gift.lang
        });

    if (error) {
        throw error;
    }

    console.log("GIFT SAVED ONLINE:", giftId);

    return giftId;
}

async function getMediaURL(path) {

    if (!path) return null;

    const { data, error } = await db.storage
        .from(BUCKET_NAME)
        .createSignedUrl(path, 3600);

    if (error) {
        throw error;
    }

    return data.signedUrl;
}


async function loadGiftOnline(id) {

    await connectSupabase();

    const { data: unlocked, error: accessError } =
        await db.rpc("unlock_gift", {
            p_gift_id: id
        });

    if (accessError) {
        throw accessError;
    }

    if (!unlocked) {
        throw new Error("Surprise not found.");
    }

    const { data, error } = await db
        .from("gifts")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        throw error;
    }

    const photos = await Promise.all(
        (data.photo_paths || []).map(path =>
            getMediaURL(path)
        )
    );

    return {
        id: data.id,
        recipient: data.recipient,
        sender: data.sender,
        message: data.message,
        type: data.type,
        theme: data.theme,
        bouquet: data.bouquet,
        duration: data.duration,
        lang: data.lang,

        video: await getMediaURL(data.video_path),

        audio: await getMediaURL(data.audio_path),

        music: await getMediaURL(data.music_path),

        photos: photos
    };
}

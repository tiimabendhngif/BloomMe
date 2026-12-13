const $ = id => document.getElementById(id);

// =====================================
// TRANSLATIONS
// =====================================

const texts = {

    en: {
        home: "Home",
        title: "Create a memory that never fades.",
        subtitle: "Turn your feelings into an unforgettable surprise.",
        chooseType: "Choose your experience",
        letter: "Love Letter",
        video: "Video Message",
        voice: "Voice Message",
        album: "Memory Album",
        recipient: "Recipient's name",
        sender: "Your name",
        message: "Your personal message",
        recordVideo: "Start recording",
        recordVoice: "Record my voice",
        stop: "Stop recording",
        retake: "Retake video",
        uploadVideo: "Import a video",
        uploadAudio: "Import audio",
        uploadPhotos: "Add your favorite photos",
        duration: "Duration per photo",
        theme: "Choose your emotional universe",
        romantic: "Romantic",
        memory: "Memories",
        happy: "Happy",
        healing: "Healing",
        music: "Background music",
        uploadMusic: "Import your music",
        removeMusic: "Remove music",
        preview: "Preview my creation",
        downloadMedia: "Download my media",
        saveGift: "Save my surprise & generate QR code",
        viewGift: "Discover the surprise",
        copy: "Copy surprise link",
        copied: "Link copied",
        downloadQR: "Download my personalized card",
        printQR: "Print bouquet card",
        qrTitle: "Your emotional QR code",
        qrDescription: "Print this card and place it inside your bouquet.",
        scan: "Scan to discover your surprise",
        localNote: "Your creation is stored in this browser.",
        shareNote: "This QR code opens the saved creation in this same browser. Sharing multimedia with another phone requires online storage.",
        livePreview: "LIVE PREVIEW",
        giftIntro: "Someone has something special to tell you.",
        open: "Open my surprise ♡",
        ending: "An emotion that never fades.",
        for: "For",
        from: "With love,",
        defaultName: "Someone special",
        recording: "Recording in progress...",
        ready: "Your media is ready.",
        permission: "Check your camera and microphone permissions.",
        unsupported: "Use a compatible browser on localhost or HTTPS.",
        missing: "Please add the selected media.",
        required: "Please enter the recipient's name.",
        messageRequired: "Please write your message.",
        saved: "Surprise saved successfully.",
        saveError: "Unable to save your surprise.",
        qrError: "Unable to generate the QR code. Check your connection.",
        limit: "Maximum 12 photos.",
        saving: "Saving your creation..."
    },

    fr: {
        home: "Accueil",
        title: "Créez un souvenir qui ne se fane jamais.",
        subtitle: "Transformez vos émotions en une surprise inoubliable.",
        chooseType: "Choisissez votre expérience",
        letter: "Lettre émotionnelle",
        video: "Message vidéo",
        voice: "Message vocal",
        album: "Album souvenirs",
        recipient: "Nom du destinataire",
        sender: "Votre prénom",
        message: "Votre message personnel",
        recordVideo: "Démarrer l'enregistrement",
        recordVoice: "Enregistrer ma voix",
        stop: "Arrêter l'enregistrement",
        retake: "Refaire la vidéo",
        uploadVideo: "Importer une vidéo",
        uploadAudio: "Importer un audio",
        uploadPhotos: "Ajouter vos photos préférées",
        duration: "Durée par photo",
        theme: "Choisissez votre univers émotionnel",
        romantic: "Romantique",
        memory: "Souvenirs",
        happy: "Bonheur",
        healing: "Sérénité",
        music: "Musique de fond",
        uploadMusic: "Importer votre musique",
        removeMusic: "Supprimer la musique",
        preview: "Prévisualiser ma création",
        downloadMedia: "Télécharger mon média",
        saveGift: "Enregistrer et générer le QR code",
        viewGift: "Découvrir la surprise",
        copy: "Copier le lien",
        copied: "Lien copié",
        downloadQR: "Télécharger ma carte personnalisée",
        printQR: "Imprimer la carte du bouquet",
        qrTitle: "Votre QR code émotionnel",
        qrDescription: "Imprimez cette carte et placez-la dans votre bouquet.",
        scan: "Scannez pour découvrir votre surprise",
        localNote: "Votre création est enregistrée dans ce navigateur.",
        shareNote: "Ce QR code ouvre la création sauvegardée dans ce même navigateur. Le partage multimédia avec un autre téléphone nécessite un stockage en ligne.",
        livePreview: "APERÇU EN DIRECT",
        giftIntro: "Quelqu'un a quelque chose de spécial à vous dire.",
        open: "Ouvrir ma surprise ♡",
        ending: "Une émotion qui ne se fane jamais.",
        for: "Pour",
        from: "Avec affection,",
        defaultName: "Une personne spéciale",
        recording: "Enregistrement en cours...",
        ready: "Votre média est prêt.",
        permission: "Vérifiez les autorisations de la caméra et du microphone.",
        unsupported: "Utilisez un navigateur compatible sur localhost ou HTTPS.",
        missing: "Veuillez ajouter le média sélectionné.",
        required: "Veuillez saisir le nom du destinataire.",
        messageRequired: "Veuillez écrire votre message.",
        saved: "Surprise enregistrée avec succès.",
        saveError: "Impossible d'enregistrer votre surprise.",
        qrError: "Impossible de générer le QR code. Vérifiez votre connexion.",
        limit: "12 photos maximum.",
        saving: "Enregistrement de votre création..."
    },

    ar: {
        home: "الرئيسية",
        title: "اصنع ذكرى لا تذبل أبداً",
        subtitle: "حوّل مشاعرك إلى مفاجأة لا تُنسى.",
        chooseType: "اختر تجربتك الخاصة",
        letter: "رسالة عاطفية",
        video: "رسالة فيديو",
        voice: "رسالة صوتية",
        album: "ألبوم الذكريات",
        recipient: "اسم المستلم",
        sender: "اسمك",
        message: "رسالتك الشخصية",
        recordVideo: "ابدأ تسجيل الفيديو",
        recordVoice: "سجل صوتك",
        stop: "إيقاف التسجيل",
        retake: "إعادة تسجيل الفيديو",
        uploadVideo: "رفع فيديو",
        uploadAudio: "رفع ملف صوتي",
        uploadPhotos: "أضف صورك المفضلة",
        duration: "مدة عرض كل صورة",
        theme: "اختر الطابع العاطفي",
        romantic: "رومانسي",
        memory: "ذكريات",
        happy: "سعادة",
        healing: "سكينة",
        music: "موسيقى الخلفية",
        uploadMusic: "أضف موسيقاك",
        removeMusic: "حذف الموسيقى",
        preview: "معاينة إبداعك",
        downloadMedia: "تحميل الملف",
        saveGift: "حفظ المفاجأة وإنشاء رمز QR",
        viewGift: "اكتشف المفاجأة",
        copy: "نسخ الرابط",
        copied: "تم نسخ الرابط",
        downloadQR: "تحميل بطاقتي المخصصة",
        printQR: "طباعة بطاقة الباقة",
        qrTitle: "رمز المفاجأة الخاص بك",
        qrDescription: "اطبع هذه البطاقة وضعها داخل باقة الزهور.",
        scan: "امسح الرمز لاكتشاف مفاجأتك",
        localNote: "يتم حفظ إبداعك في هذا المتصفح.",
        shareNote: "يفتح هذا الرمز المفاجأة المحفوظة في نفس المتصفح. تتطلب مشاركة الوسائط مع هاتف آخر تخزيناً عبر الإنترنت.",
        livePreview: "معاينة مباشرة",
        giftIntro: "هناك من يريد أن يخبرك بشيء مميز.",
        open: "افتح مفاجأتك ♡",
        ending: "مشاعر لا تذبل أبداً.",
        for: "إلى",
        from: "مع المحبة،",
        defaultName: "شخص مميز",
        recording: "جارٍ التسجيل...",
        ready: "ملفك جاهز.",
        permission: "تحقق من أذونات الكاميرا والميكروفون.",
        unsupported: "استخدم متصفحاً متوافقاً عبر localhost أو HTTPS.",
        missing: "يرجى إضافة الملف المختار.",
        required: "يرجى إدخال اسم المستلم.",
        messageRequired: "يرجى كتابة رسالتك.",
        saved: "تم حفظ المفاجأة بنجاح.",
        saveError: "تعذر حفظ المفاجأة.",
        qrError: "تعذر إنشاء رمز QR. تحقق من الاتصال بالإنترنت.",
        limit: "12 صورة كحد أقصى.",
        saving: "جارٍ حفظ إبداعك..."
    }
};


// =====================================
// CUSTOMER STATE
// =====================================

const params = new URLSearchParams(location.search);

let lang = "en";

try {
    lang = params.get("lang") ||
        localStorage.getItem("bloomLanguage") ||
        "en";
} catch {}

const state = {
    type: "letter",
    theme: "romantic",
    video: null,
    audio: null,
    photos: [],
    music: null
};

const symbols = {
    romantic: "♡",
    memory: "✧",
    happy: "☀",
    healing: "❀"
};

const flowerIcons = [
    "🌹", "🌻", "🌷", "🌼", "🌸", "🪻"
];

const flowerIndex = params.has("flower")
    ? Number(params.get("flower"))
    : -1;

const bouquet = flowerIcons[flowerIndex] || "💐";

$("selectedBouquet").textContent = bouquet.repeat(3);

let recorder = null;
let stream = null;
let busy = false;
let saving = false;

let albumTimer = null;
let recordingTimer = null;
let recordingStart = 0;

let previewURLs = [];
let galleryURLs = [];

let recordedVideoURL = null;
let recordedAudioURL = null;

let savedURL = null;
let savedGift = null;
let qrReady = false;
let editVersion = 0;

const musicPlayer = new Audio();

musicPlayer.loop = true;
musicPlayer.volume = 0.2;


// =====================================
// LANGUAGE
// =====================================

function setLanguage(language) {

    lang = ["fr", "en", "ar"].includes(language)
        ? language
        : "en";

    try {
        localStorage.setItem("bloomLanguage", lang);
    } catch {}

    document.documentElement.lang = lang;

    document.documentElement.dir =
        lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {

            element.textContent =
                texts[lang][element.dataset.i18n] || "";
        });

    document.querySelectorAll("[data-lang]")
        .forEach(button => {

            const active = button.dataset.lang === lang;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });

    updatePreview();

    updatePrintCard();
}

document.querySelectorAll("[data-lang]")
    .forEach(button => {

        button.onclick = () => {
            setLanguage(button.dataset.lang);
        };
    });


// =====================================
// INVALIDATE OLD QR CODE
// =====================================

function markChanged() {

    editVersion++;

    $("shareArea").hidden = true;

    $("qrBox").replaceChildren();

    $("downloadQR").disabled = true;
    $("printQR").disabled = true;

    qrReady = false;
    savedURL = null;
    savedGift = null;
}


// =====================================
// EXPERIENCE TYPE
// =====================================

function selectType(type) {

    if (busy) return;

    state.type = type;

    document.querySelectorAll("[data-type]")
        .forEach(button => {

            const active = button.dataset.type === type;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });

    $("videoTools").hidden = type !== "video";

    $("voiceTools").hidden = type !== "voice";

    $("albumTools").hidden = type !== "album";

    $("recordedVideo").pause();
    $("recordedAudio").pause();

    resetPreview();

    updateDownload();

    markChanged();
}

document.querySelectorAll("[data-type]")
    .forEach(button => {

        button.onclick = () => {
            selectType(button.dataset.type);
        };
    });


// =====================================
// THEME
// =====================================

document.querySelectorAll("[data-theme]")
    .forEach(button => {

        button.onclick = () => {

            state.theme = button.dataset.theme;

            document.querySelectorAll("[data-theme]")
                .forEach(item => {

                    item.classList.toggle(
                        "active",
                        item.dataset.theme === state.theme
                    );
                });

            updatePreview();

            markChanged();
        };
    });


// =====================================
// LIVE PREVIEW
// =====================================

function updatePreview() {

    const t = texts[lang];

    $("giftPreview").className =
        "gift " + state.theme;

    $("giftSymbol").textContent =
        symbols[state.theme];

    $("giftRecipient").textContent =
        t.for + " " +
        ($("recipient").value.trim() || t.defaultName);

    $("giftMessage").textContent =
        $("message").value;

    $("giftSender").textContent =
        $("sender").value.trim()
            ? t.from + " " + $("sender").value
            : "";
}

["recipient", "sender", "message"]
    .forEach(id => {

        $(id).oninput = () => {

            updatePreview();

            markChanged();
        };
    });

$("duration").onchange = () => {

    resetPreview();

    markChanged();
};


// =====================================
// RECORDING TIMER
// =====================================

function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);

    const remaining = seconds % 60;

    return String(minutes).padStart(2, "0") +
        ":" +
        String(remaining).padStart(2, "0");
}

function startTimer(type) {

    recordingStart = Date.now();

    $("recordingTime").textContent = "00:00";

    $("audioTimer").textContent = "00:00";

    $("recordingBadge").hidden = type !== "video";

    $("audioTimer").hidden = type !== "voice";

    clearInterval(recordingTimer);

    recordingTimer = setInterval(() => {

        const seconds = Math.floor(
            (Date.now() - recordingStart) / 1000
        );

        const time = formatTime(seconds);

        $("recordingTime").textContent = time;

        $("audioTimer").textContent = time;

    }, 250);
}

function stopTimer() {

    clearInterval(recordingTimer);

    recordingTimer = null;

    $("recordingBadge").hidden = true;

    $("audioTimer").hidden = true;
}


// =====================================
// RECORDING BUTTONS
// =====================================

function setBusy(value, type) {

    busy = value;

    $("startVideo").disabled = value;
    $("startAudio").disabled = value;

    $("saveGift").disabled = value || saving;

    $("videoUpload").disabled = value;
    $("audioUpload").disabled = value;

    $("retakeVideo").disabled = value;

    $("stopVideo").disabled =
        !(value && type === "video");

    $("stopAudio").disabled =
        !(value && type === "voice");

    document.querySelectorAll("[data-type]")
        .forEach(button => {

            button.disabled = value;
        });
}

function releaseStream() {

    if (stream) {

        stream.getTracks().forEach(track => {
            track.stop();
        });

        stream = null;
    }

    $("camera").srcObject = null;

    $("camera").hidden = true;

    $("voiceAnimation").classList.remove("recording");

    stopTimer();
}


// =====================================
// RECORDED MEDIA PREVIEW
// =====================================

function showRecordedMedia(type) {

    if (type === "video") {

        $("recordedVideo").pause();

        if (recordedVideoURL) {
            URL.revokeObjectURL(recordedVideoURL);
        }

        recordedVideoURL =
            URL.createObjectURL(state.video);

        $("recordedVideo").src = recordedVideoURL;

        $("recordedVideo").hidden = false;

        $("retakeVideo").hidden = false;

    } else {

        $("recordedAudio").pause();

        if (recordedAudioURL) {
            URL.revokeObjectURL(recordedAudioURL);
        }

        recordedAudioURL =
            URL.createObjectURL(state.audio);

        $("recordedAudio").src = recordedAudioURL;

        $("recordedAudio").hidden = false;
    }
}


// =====================================
// CAMERA AND MICROPHONE
// =====================================

async function startRecording(type) {

    if (busy || saving) return;

    if (
        !window.isSecureContext ||
        !navigator.mediaDevices?.getUserMedia ||
        typeof MediaRecorder === "undefined"
    ) {

        $("status").textContent =
            texts[lang].unsupported;

        return;
    }

    setBusy(true, type);

    $("stopVideo").disabled = true;

    $("stopAudio").disabled = true;

    resetPreview();

    markChanged();

    $("recordedVideo").pause();
    $("recordedAudio").pause();

    try {

        stream = await navigator.mediaDevices.getUserMedia(
    type === "video"
        ? {
            video: {
                facingMode: "user",
                width: { ideal: 640 },
                height: { ideal: 480 },
                frameRate: { ideal: 24, max: 30 }
            },
            audio: true
        }
        : {
            audio: true
        }
);

        if (type === "video") {

            $("recordedVideo").hidden = true;

            $("camera").srcObject = stream;

            $("camera").hidden = false;

        } else {

            $("recordedAudio").hidden = true;

            $("voiceAnimation")
                .classList.add("recording");
        }

        const chunks = [];

        
const candidates = type === "video"
    ? [
        "video/mp4",
        "video/webm;codecs=vp8,opus",
        "video/webm"
    ]
    : [
        "audio/mp4",
        "audio/webm;codecs=opus",
        "audio/webm"
    ];

const mimeType = candidates.find(m =>
    typeof MediaRecorder.isTypeSupported === "function"
    && MediaRecorder.isTypeSupported(m)
);

let currentRecorder;

try {
    currentRecorder = new MediaRecorder(stream, {
        ...(mimeType ? { mimeType } : {}),
        ...(type === "video"
            ? {
                videoBitsPerSecond: 1000000,
                audioBitsPerSecond: 96000
            }
            : {
                audioBitsPerSecond: 96000
            })
    });
} catch {
    currentRecorder = new MediaRecorder(stream);
}


        currentRecorder.onstop = () => {

            const blob = new Blob(chunks, {

                type: currentRecorder.mimeType ||
                    (type === "video"
                        ? "video/webm"
                        : "audio/webm")
            });

            releaseStream();

            recorder = null;

            setBusy(false, type);

            if (!blob.size) {

                $("status").textContent =
                    texts[lang].missing;

                return;
            }

            if (type === "video") {

                state.video = blob;

            } else {

                state.audio = blob;
            }

            showRecordedMedia(type);

            updateDownload();

            markChanged();

            $("status").textContent =
                texts[lang].ready;
        };

        currentRecorder.onerror = () => {

            releaseStream();

            setBusy(false, type);

            $("status").textContent =
                texts[lang].unsupported;
        };

        currentRecorder.start();

        setBusy(true, type);

        startTimer(type);

        $("status").textContent =
            texts[lang].recording;

    } catch {

        releaseStream();

        recorder = null;

        setBusy(false, type);

        $("status").textContent =
            texts[lang].permission;
    }
}



function stopRecording() {

    if (!recorder) {
        return;
    }

    const activeRecorder = recorder;
    const activeStream = stream;
    const type = state.type;

    try {

        if (activeRecorder.state !== "inactive") {
            activeRecorder.stop();
        }

        stopTimer();

        $("stopVideo").disabled = true;
        $("stopAudio").disabled = true;

        if (activeStream) {
            activeStream.getTracks().forEach(track => {
                track.stop();
            });
        }

        $("camera").srcObject = null;
        $("camera").hidden = true;

        console.log("Recording stopped");

        setTimeout(() => {
            if (recorder === activeRecorder) {

                releaseStream();
                recorder = null;
                setBusy(false, type);

                $("status").textContent =
                    "Recording could not be finalized. Please try again.";
            }
        }, 5000);

    } catch (error) {

        console.error("STOP ERROR:", error);

        releaseStream();
        recorder = null;

        setBusy(false, type);

        $("status").textContent = error.message;
    }
}


$("startVideo").onclick = () => {
    startRecording("video");
};

$("startAudio").onclick = () => {
    startRecording("voice");
};

$("stopVideo").onclick = stopRecording;

$("stopAudio").onclick = stopRecording;

$("retakeVideo").onclick = () => {
    startRecording("video");
};


// =====================================
// IMPORT VIDEO AND AUDIO
// =====================================

$("videoUpload").onchange = event => {

    const file = event.target.files[0];

    if (!file || !file.type.startsWith("video/")) {
        return;
    }

    state.video = file;

    resetPreview();

    showRecordedMedia("video");

    updateDownload();

    markChanged();

    $("status").textContent =
        texts[lang].ready + " " + file.name;
};

$("audioUpload").onchange = event => {

    const file = event.target.files[0];

    if (!file || !file.type.startsWith("audio/")) {
        return;
    }

    state.audio = file;

    resetPreview();

    showRecordedMedia("voice");

    updateDownload();

    markChanged();

    $("status").textContent =
        texts[lang].ready + " " + file.name;
};


// =====================================
// PHOTO ALBUM
// =====================================

$("photoUpload").onchange = event => {

    const files = Array.from(event.target.files)
        .filter(file => file.type.startsWith("image/"));

    const remaining = 12 - state.photos.length;

    state.photos.push(...files.slice(0, remaining));

    resetPreview();

    renderGallery();

    markChanged();

    $("status").textContent =
        files.length > remaining
            ? texts[lang].limit
            : texts[lang].ready;

    event.target.value = "";
};

function renderGallery() {

    galleryURLs.forEach(url => {
        URL.revokeObjectURL(url);
    });

    galleryURLs = [];

    $("photoGallery").replaceChildren();

    state.photos.forEach((file, index) => {

        const item = document.createElement("div");

        item.className = "photo-item";

        const image = document.createElement("img");

        const url = URL.createObjectURL(file);

        galleryURLs.push(url);

        image.src = url;

        image.alt = file.name || "Memory";

        const remove = document.createElement("button");

        remove.textContent = "×";

        remove.onclick = () => {

            resetPreview();

            state.photos.splice(index, 1);

            renderGallery();

            markChanged();
        };

        item.append(image, remove);

        $("photoGallery").append(item);
    });
}

function makeURL(file) {

    const url = URL.createObjectURL(file);

    previewURLs.push(url);

    return url;
}


// =====================================
// BACKGROUND MUSIC
// =====================================

$("musicUpload").onchange = event => {

    const file = event.target.files[0];

    if (!file || !file.type.startsWith("audio/")) {
        return;
    }

    resetPreview();

    state.music = file;

    markChanged();

    $("status").textContent =
        texts[lang].ready + " " + file.name;
};

$("removeMusic").onclick = () => {

    resetPreview();

    state.music = null;

    $("musicUpload").value = "";

    markChanged();
};


// =====================================
// PREVIEW
// =====================================

function resetPreview() {

    clearInterval(albumTimer);

    albumTimer = null;

    musicPlayer.pause();

    musicPlayer.removeAttribute("src");

    musicPlayer.load();

    $("giftMedia")
        .querySelectorAll("video, audio")
        .forEach(media => media.pause());

    $("giftMedia").replaceChildren();

    previewURLs.forEach(url => {
        URL.revokeObjectURL(url);
    });

    previewURLs = [];

    $("giftContent").hidden = true;

    $("openGift").hidden = false;

    updatePreview();
}

function hasMedia() {

    if (state.type === "video") {
        return Boolean(state.video);
    }

    if (state.type === "voice") {
        return Boolean(state.audio);
    }

    if (state.type === "album") {
        return state.photos.length > 0;
    }

    return true;
}

$("openGift").onclick = async () => {

    if (busy) return;

    if (!hasMedia()) {

        $("status").textContent = texts[lang].missing;

        return;
    }

    resetPreview();

    $("recordedVideo").pause();

    $("recordedAudio").pause();

    $("giftContent").hidden = false;

    $("openGift").hidden = true;

    if (state.type === "video") {

        const video = document.createElement("video");

        video.src = makeURL(state.video);

        video.controls = true;

        video.playsInline = true;

        $("giftMedia").append(video);
    }

    if (state.type === "voice") {

        const audio = document.createElement("audio");

        audio.src = makeURL(state.audio);

        audio.controls = true;

        $("giftMedia").append(audio);
    }

    if (state.type === "album") {

        const urls = state.photos.map(makeURL);

        const image = document.createElement("img");

        image.className = "album-image";

        image.alt = "Personal memory";

        let index = 0;

        image.src = urls[index];

        $("giftMedia").append(image);

        albumTimer = setInterval(() => {

            index = (index + 1) % urls.length;

            image.src = urls[index];

            image.animate(

                [{ opacity: 0 }, { opacity: 1 }],

                { duration: 500 }
            );

        }, Number($("duration").value));
    }

    if (
        state.music &&
        ["letter", "album"].includes(state.type)
    ) {

        musicPlayer.src = makeURL(state.music);

        try {
            await musicPlayer.play();
        } catch {}
    }
};

$("previewButton").onclick = () => {

    resetPreview();

    document.querySelector(".preview-column")
        .scrollIntoView({
            behavior: "smooth"
        });

    $("openGift").click();
};


// =====================================
// DOWNLOAD RECORDED MEDIA
// =====================================

function updateDownload() {

    $("downloadMedia").hidden = !(

        (state.type === "video" && state.video) ||

        (state.type === "voice" && state.audio)
    );
}

$("downloadMedia").onclick = () => {

    const file = state.type === "video"
        ? state.video
        : state.audio;

    if (!file) return;

    let extension = "webm";

    if (file.type.includes("mp4")) {

        extension = state.type === "video"
            ? "mp4"
            : "m4a";

    } else if (file.type.includes("mpeg")) {

        extension = "mp3";

    } else if (file.type.includes("ogg")) {

        extension = "ogg";

    } else if (file.type.includes("wav")) {

        extension = "wav";

    } else if (file.type.includes("quicktime")) {

        extension = "mov";
    }

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;

    link.download =
        file.name || "bloom-memory." + extension;

    document.body.append(link);

    link.click();

    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
};


// =====================================
// INDEXEDDB DATABASE
// =====================================

function openDatabase() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open("BloomMeDB", 1);

        request.onupgradeneeded = () => {

            const db = request.result;

            if (!db.objectStoreNames.contains("gifts")) {

                db.createObjectStore("gifts", {

                    keyPath: "id"
                });
            }
        };

        request.onsuccess = () => {

            resolve(request.result);
        };

        request.onerror = () => {

            reject(request.error);
        };
    });
}

async function storeGift(gift) {

    const db = await openDatabase();

    return new Promise((resolve, reject) => {

        const tx = db.transaction("gifts", "readwrite");

        tx.objectStore("gifts").put(gift);

        tx.oncomplete = () => {

            db.close();

            resolve();
        };

        tx.onerror = () => {

            db.close();

            reject(tx.error);
        };

        tx.onabort = () => {

            db.close();

            reject(tx.error);
        };
    });
}


// =====================================
// PRINT CARD TEXT
// =====================================


function updatePrintCard() {

    if (!savedGift) return;

    const t = texts[lang];

    const themes = [
        "romantic",
        "memory",
        "happy",
        "healing"
    ];

    const selectedTheme =
        themes.includes(savedGift.theme)
            ? savedGift.theme
            : "romantic";

    $("printCard").className =
        "print-card " + selectedTheme;

    if ($("cardFlower")) {
        $("cardFlower").textContent =
            savedGift.bouquet || "💐";
    }

    $("cardRecipient").textContent =
        t.for + " " + savedGift.recipient;

    $("cardScan").textContent = t.scan;

    $("cardSlogan").textContent = t.ending;
}


// =====================================
// GENERATE QR CODE
// =====================================

function generateQRCode(url) {

    const box = $("qrBox");

    box.replaceChildren();

    qrReady = false;

    $("downloadQR").disabled = true;

    $("printQR").disabled = true;

    try {

        if (typeof QRCode === "undefined") {

            throw new Error("QRCode library unavailable");
        }

        new QRCode(box, {

            text: url,

            width: 240,

            height: 240,

            colorDark: "#000000",

            colorLight: "#ffffff",

            correctLevel: QRCode.CorrectLevel.M
        });

        qrReady = true;

        $("downloadQR").disabled = false;

        $("printQR").disabled = false;

    } catch {

        box.replaceChildren();

        box.textContent = texts[lang].qrError;

        $("status").textContent = texts[lang].qrError;
    }
}


// =====================================
// GET QR CODE IMAGE
// =====================================

function getQRImage() {

    if (!qrReady) return null;

    const original = $("qrBox").querySelector("canvas");

    if (!original) return null;

    // Add a white quiet zone for easier scanning.

    const padding = 48;

    const output = document.createElement("canvas");

    output.width = original.width + padding * 2;

    output.height = original.height + padding * 2;

    const ctx = output.getContext("2d");

    ctx.fillStyle = "#ffffff";

    ctx.fillRect(0, 0, output.width, output.height);

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(original, padding, padding);

    return output.toDataURL("image/png");
}


// =====================================
// DOWNLOAD QR CODE
// =====================================


$("downloadQR").onclick = async function () {

    if (!qrReady || !savedGift) return;

    const button = $("downloadQR");

    button.disabled = true;

    try {

        updatePrintCard();

        await document.fonts.ready;

        const card = document.getElementById("printCard");

        const canvas = await html2canvas(card, {
            scale: 4,
            backgroundColor: null,
            useCORS: true,
            logging: false
        });

        const image = canvas.toDataURL("image/png");

        const link = document.createElement("a");

        link.href = image;

        link.download =
            "BLOOM-ME-CARD-" +
            savedGift.theme +
            "-" +
            Date.now() +
            ".png";

        document.body.appendChild(link);

        link.click();

        link.remove();

        console.log("FULL CARD DOWNLOADED");

    } catch (error) {

        console.error("CARD DOWNLOAD ERROR:", error);

        alert(error.message);

    } finally {

        button.disabled = !qrReady;
    }

};



// =====================================
// PRINT BOUQUET CARD
// =====================================

$("printQR").onclick = () => {

    if (!qrReady || $("shareArea").hidden) return;

    window.print();
};


// =====================================
// COPY LINK
// =====================================

$("copyLink").onclick = async () => {

    if (!savedURL) return;

    try {

        await navigator.clipboard.writeText(savedURL);

        $("copyLink").textContent = texts[lang].copied;

    } catch {

        prompt(texts[lang].copy, savedURL);
    }
};


// =====================================
// SAVE GIFT AND CREATE QR CODE
// =====================================

$("saveGift").onclick = async () => {

    if (busy || saving) return;

    const t = texts[lang];

    if (!$("recipient").value.trim()) {

        $("status").textContent = t.required;

        $("recipient").focus();

        return;
    }

    if (
        state.type === "letter" &&
        !$("message").value.trim()
    ) {

        $("status").textContent = t.messageRequired;

        $("message").focus();

        return;
    }

    if (!hasMedia()) {

        $("status").textContent = t.missing;

        return;
    }

    saving = true;

    $("saveGift").disabled = true;

    $("status").textContent = t.saving;

    markChanged();

    const currentVersion = editVersion;

    const id = crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now() + "-" +
          Math.random().toString(36).slice(2);

    const gift = {

        id: id,

        recipient: $("recipient").value.trim(),

        sender: $("sender").value.trim(),

        message: $("message").value,

        type: state.type,

        theme: state.theme,

        video: state.type === "video"
            ? state.video
            : null,

        audio: state.type === "voice"
            ? state.audio
            : null,

        photos: state.type === "album"
            ? [...state.photos]
            : [],

        music: state.music,

        duration: Number($("duration").value),

        bouquet: bouquet,

        lang: lang,

        createdAt: new Date().toISOString()
    };

    try {

       const onlineId = await saveGiftOnline(gift);

        if (currentVersion !== editVersion) {

            $("status").textContent = "";

            return;
        }

        const url = new URL(
    "https://tiimabendhngif.github.io/BloomMe/reveal.html"
);

        url.searchParams.set("id", onlineId);

        url.searchParams.set("lang", lang);

        savedURL = url.href;

        savedGift = gift;

        $("revealLink").href = savedURL;

        $("copyLink").textContent = texts[lang].copy;

        $("shareArea").hidden = false;

        updatePrintCard();

        $("status").textContent = texts[lang].saved;

        generateQRCode(savedURL);

        $("shareArea").scrollIntoView({

            behavior: "smooth",

            block: "start"
        });

    } catch (error) {

    console.error("SAVE GIFT ERROR", error);

    $("status").textContent =
        texts[lang].saveError + " " +
        (error?.message || "");

    } finally {

        saving = false;

        $("saveGift").disabled = busy;
    }
};


// =====================================
// CLEANUP
// =====================================

window.addEventListener("pagehide", () => {

    releaseStream();

    resetPreview();

    galleryURLs.forEach(url => {
        URL.revokeObjectURL(url);
    });

    if (recordedVideoURL) {
        URL.revokeObjectURL(recordedVideoURL);
    }

    if (recordedAudioURL) {
        URL.revokeObjectURL(recordedAudioURL);
    }
});


// =====================================
// INITIALIZE
// =====================================

setLanguage(lang);

selectType("letter");

updatePreview();

console.log("BLOOM ME V4 — QR Studio loaded");

connectSupabase()
    .then(user => {
        console.log("SUPABASE CONNECTED");
        console.log("User ID:", user.id);
    })
    .catch(error => {
        console.error("SUPABASE ERROR:", error.message);
    });


const $ = id => document.getElementById(id);

const translations = {

    fr: {
        home: "Accueil",
        studio: "Studio émotionnel",
        tag: "PLUS QU'UN BOUQUET, UNE ÉMOTION",
        title: "Des fleurs pour dire<br><em>l'inexprimable.</em>",
        description: "Composez un bouquet unique et créez une surprise émotionnelle avec vos photos, votre voix ou votre vidéo.",
        slogan: "Laissez vos fleurs parler.",
        start: "Créer mon bouquet →",
        feel: "Ressentir",
        feelText: "Choisissez votre émotion.",
        create: "Créer",
        createText: "Personnalisez votre bouquet.",
        personalize: "Personnaliser",
        personalizeText: "Créez votre propre souvenir multimédia.",
        surprise: "Surprendre",
        surpriseText: "Offrez une expérience inoubliable.",
        step: "ÉTAPE",
        back: "← Retour",
        next: "Continuer →",
        restart: "Recommencer",
        error: "Veuillez sélectionner une option.",
        recommendation: "Notre recommandation : ",
        studioButton: "Créer ma surprise personnalisée →",

        steps: [
            ["Quelle est l'occasion ?", "Chaque moment mérite ses fleurs."],
            ["Que souhaitez-vous transmettre ?", "Choisissez votre émotion."],
            ["Votre recommandation florale", "Vous pouvez modifier notre suggestion."],
            ["Personnalisez votre bouquet", "Choisissez votre palette de couleurs."],
            ["Votre bouquet est prêt", "Créez maintenant votre surprise dans Emotional Studio."]
        ],

        occasions: [
            "Anniversaire",
            "Amour",
            "Remerciement",
            "Mariage",
            "Excuses",
            "Sans occasion"
        ],

        emotions: [
            "Amour",
            "Gratitude",
            "Joie",
            "Réconfort",
            "Admiration",
            "Nostalgie"
        ],

        flowers: [
            "Rose",
            "Tournesol",
            "Tulipe",
            "Marguerite",
            "Orchidée",
            "Lavande"
        ],

        meanings: [
            "Passion et tendresse",
            "Lumière et reconnaissance",
            "Joie et fraîcheur",
            "Douceur et espoir",
            "Élégance et admiration",
            "Souvenirs et sérénité"
        ],

        colors: [
            "Rose poudré",
            "Rouge profond",
            "Blanc crème",
            "Jaune solaire",
            "Violet pastel",
            "Vert sauge"
        ]
    },

    en: {
        home: "Home",
        studio: "Emotional Studio",
        tag: "MORE THAN A BOUQUET, AN EMOTION",
        title: "Flowers for the words<br><em>left unsaid.</em>",
        description: "Create a unique bouquet and an emotional surprise with your photos, voice or video.",
        slogan: "Let your flowers speak.",
        start: "Create my bouquet →",
        feel: "Feel",
        feelText: "Choose your emotion.",
        create: "Create",
        createText: "Customize your bouquet.",
        personalize: "Personalize",
        personalizeText: "Create your own multimedia memory.",
        surprise: "Surprise",
        surpriseText: "Offer an unforgettable experience.",
        step: "STEP",
        back: "← Back",
        next: "Continue →",
        restart: "Start again",
        error: "Please select an option.",
        recommendation: "Our recommendation: ",
        studioButton: "Create my personalized surprise →",

        steps: [
            ["What is the occasion?", "Every moment deserves its flowers."],
            ["What would you like to express?", "Choose your emotion."],
            ["Your floral recommendation", "Feel free to change our suggestion."],
            ["Customize your bouquet", "Choose your favorite color palette."],
            ["Your bouquet is ready", "Create your surprise in Emotional Studio."]
        ],

        occasions: [
            "Birthday",
            "Love",
            "Thank you",
            "Wedding",
            "Apology",
            "Just because"
        ],

        emotions: [
            "Love",
            "Gratitude",
            "Joy",
            "Comfort",
            "Admiration",
            "Nostalgia"
        ],

        flowers: [
            "Rose",
            "Sunflower",
            "Tulip",
            "Daisy",
            "Orchid",
            "Lavender"
        ],

        meanings: [
            "Passion and tenderness",
            "Light and appreciation",
            "Joy and freshness",
            "Gentleness and hope",
            "Elegance and admiration",
            "Memories and serenity"
        ],

        colors: [
            "Powder pink",
            "Deep red",
            "Cream white",
            "Sunny yellow",
            "Pastel purple",
            "Sage green"
        ]
    },

    ar: {
        home: "الرئيسية",
        studio: "استوديو المشاعر",
        tag: "أكثر من مجرد باقة، إنها مشاعر",
        title: "زهور تعبّر عمّا<br><em>تعجز الكلمات عن قوله</em>",
        description: "صمّم باقة فريدة ومفاجأة عاطفية باستخدام صورك أو صوتك أو فيديو خاص بك.",
        slogan: "دع زهورك تتحدث.",
        start: "صمّم باقتي ←",
        feel: "اشعر",
        feelText: "اختر مشاعرك.",
        create: "أبدع",
        createText: "صمّم باقتك الخاصة.",
        personalize: "خصّص",
        personalizeText: "اصنع ذكرياتك الرقمية.",
        surprise: "فاجئ",
        surpriseText: "امنح تجربة لا تُنسى.",
        step: "المرحلة",
        back: "رجوع →",
        next: "متابعة ←",
        restart: "ابدأ من جديد",
        error: "يرجى اختيار أحد الخيارات.",
        recommendation: "اقتراحنا لك: ",
        studioButton: "أنشئ مفاجأتك الخاصة ←",

        steps: [
            ["ما هي المناسبة؟", "لكل لحظة زهورها الخاصة."],
            ["ما المشاعر التي تريد التعبير عنها؟", "اختر مشاعرك."],
            ["الزهور المناسبة لك", "يمكنك تغيير اقتراحنا."],
            ["خصّص باقتك", "اختر الألوان التي تفضلها."],
            ["باقتك جاهزة", "أنشئ مفاجأتك في استوديو المشاعر."]
        ],

        occasions: [
            "عيد ميلاد",
            "الحب",
            "الشكر",
            "زفاف",
            "اعتذار",
            "دون مناسبة"
        ],

        emotions: [
            "الحب",
            "الامتنان",
            "الفرح",
            "المواساة",
            "الإعجاب",
            "الحنين"
        ],

        flowers: [
            "الورد",
            "عباد الشمس",
            "التوليب",
            "الأقحوان",
            "الأوركيد",
            "الخزامى"
        ],

        meanings: [
            "الحب والحنان",
            "النور والامتنان",
            "الفرح والانتعاش",
            "الرقة والأمل",
            "الأناقة والإعجاب",
            "الذكريات والسكينة"
        ],

        colors: [
            "وردي ناعم",
            "أحمر داكن",
            "أبيض كريمي",
            "أصفر مشرق",
            "بنفسجي فاتح",
            "أخضر هادئ"
        ]
    }
};

const flowerIcons = ["🌹", "🌻", "🌷", "🌼", "🌸", "🪻"];

const occasionIcons = ["🎂", "♡", "✿", "💍", "🤍", "✧"];

const emotionIcons = ["♡", "✿", "☀", "❀", "✧", "☾"];

const colorValues = [
    "#E8A8B8",
    "#A52D46",
    "#FFF5E6",
    "#F4CD61",
    "#B29BD4",
    "#95AA8A"
];

const state = {
    occasion: null,
    emotion: null,
    flower: null,
    color: null
};

let lang = "fr";
let step = 0;

try {
    lang = localStorage.getItem("bloomLanguage") || "fr";
} catch {}

function changeLanguage(language) {

    lang = ["fr", "en", "ar"].includes(language)
        ? language
        : "fr";

    const t = translations[lang];

    document.documentElement.lang = lang;

    document.documentElement.dir =
        lang === "ar" ? "rtl" : "ltr";

    try {
        localStorage.setItem("bloomLanguage", lang);
    } catch {}

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {
            element.textContent = t[element.dataset.i18n];
        });

    $("heroTitle").innerHTML = t.title;

    document.querySelectorAll("[data-lang]")
        .forEach(button => {

            const active = button.dataset.lang === lang;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", active);
        });

    if (!$("atelier").hidden) {
        render();
    }
}

document.querySelectorAll("[data-lang]")
    .forEach(button => {

        button.onclick = () => {
            changeLanguage(button.dataset.lang);
        };
    });

function createChoices(key, names, icons) {

    const grid = document.createElement("div");

    grid.className = "choices";

    names.forEach((name, index) => {

        const button = document.createElement("button");

        button.className = "choice" +
            (state[key] === index ? " selected" : "");

        const visual = document.createElement("span");

        if (key === "color") {

            visual.className = "color-circle";
            visual.style.background = icons[index];

        } else {

            visual.className = "choice-icon";
            visual.textContent = icons[index];
        }

        const title = document.createElement("strong");

        title.textContent = name;

        button.append(visual, title);

        if (key === "flower") {

            const meaning = document.createElement("span");

            meaning.textContent =
                translations[lang].meanings[index];

            button.append(meaning);
        }

        button.onclick = () => {

            if (
                key === "emotion" &&
                state.emotion !== index
            ) {
                state.flower = index;
            }

            state[key] = index;

            render();
        };

        grid.append(button);
    });

    $("content").append(grid);
}

function render() {

    const t = translations[lang];

    $("content").replaceChildren();

    $("error").hidden = true;

    $("progressBar").style.width =
        ((step + 1) / 5 * 100) + "%";

    $("stepLabel").textContent =
        `${t.step} ${step + 1} / 5`;

    $("heading").textContent = t.steps[step][0];

    $("subtitle").textContent = t.steps[step][1];

    $("back").textContent = t.back;

    $("back").hidden = step === 0;

    $("next").textContent =
        step === 4 ? t.restart : t.next;

    if (step === 0) {

        createChoices(
            "occasion",
            t.occasions,
            occasionIcons
        );
    }

    if (step === 1) {

        createChoices(
            "emotion",
            t.emotions,
            emotionIcons
        );
    }

    if (step === 2) {

        const recommendation = document.createElement("p");

        recommendation.className = "recommendation";

        recommendation.textContent =
            t.recommendation +
            flowerIcons[state.emotion] + " " +
            t.flowers[state.emotion] + " — " +
            t.meanings[state.emotion];

        $("content").append(recommendation);

        createChoices(
            "flower",
            t.flowers,
            flowerIcons
        );
    }

    if (step === 3) {

        createChoices(
            "color",
            t.colors,
            colorValues
        );
    }

    if (step === 4) {
        showBouquet();
    }
}

function showBouquet() {

    const t = translations[lang];

    const summary = document.createElement("div");

    summary.className = "summary";

    const bouquet = document.createElement("div");

    bouquet.className = "bouquet";

    bouquet.style.background =
        colorValues[state.color] + "50";

    bouquet.textContent =
        flowerIcons[state.flower].repeat(3);

    const title = document.createElement("h3");

    title.textContent = t.flowers[state.flower];

    const details = document.createElement("p");

    details.textContent =
        t.emotions[state.emotion] + " · " +
        t.colors[state.color];

    summary.append(bouquet, title, details);

    $("content").append(summary);

    const link = document.createElement("a");

    link.className = "primary-button";

    link.textContent = t.studioButton;

    const url = new URL("studio.html", location.href);

    url.search = new URLSearchParams({
        flower: state.flower,
        color: state.color,
        emotion: state.emotion,
        occasion: state.occasion,
        lang: lang
    }).toString();

    link.href = url.href;

    $("content").append(link);
}

$("start").onclick = () => {

    $("hero").hidden = true;
    $("features").hidden = true;
    $("atelier").hidden = false;

    step = 0;

    render();

    window.scrollTo({ top: 0, behavior: "smooth" });
};

$("back").onclick = () => {

    if (step > 0) {
        step--;
        render();
    }
};

$("next").onclick = () => {

    if (step === 4) {

        Object.keys(state).forEach(key => {
            state[key] = null;
        });

        step = 0;

        $("atelier").hidden = true;
        $("hero").hidden = false;
        $("features").hidden = false;

        return;
    }

    const keys = [
        "occasion",
        "emotion",
        "flower",
        "color"
    ];

    if (state[keys[step]] === null) {

        $("error").textContent =
            translations[lang].error;

        $("error").hidden = false;

        return;
    }

    step++;

    render();
};

changeLanguage(lang);


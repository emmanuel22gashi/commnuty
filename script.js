// ---------- Toggle Dark Mode ----------
const modeToggle = document.getElementById('modeToggle');
const modeLabel = document.getElementById('modeLabel');

modeToggle.addEventListener('change', () => {
    if (modeToggle.checked) {
        document.body.classList.add('dark-mode');
        modeLabel.textContent = "الوضع الليلي";
    } else {
        document.body.classList.remove('dark-mode');
        modeLabel.textContent = "وضع النهار";
    }
});

// ---------- دعم اللغات ----------
const langSwitcher = document.getElementById('langSwitcher');
const translations = {
    ar: {
        heroTitle: "مرحبًا بكم في قبيلة الزاندي",
        heroText: "نحن نحافظ على التراث والثقافة ونشاركها مع العالم.",
        aboutTitle: "عن القبيلة",
        aboutText: "تاريخنا العريق وقيمنا الأصيلة تجعلنا فخورين بتراثنا",
        home: "الرئيسية",
        heritage: "التراث",
        family: "شجرة العائلة",
        news: "الأخبار",
        gallery: "معرض الصور",
        contact: "اتصل بنا"
    },
    en: {
        heroTitle: "Welcome to the Zande Tribe",
        heroText: "We preserve our heritage and culture and share it with the world.",
        aboutTitle: "About the Tribe",
        aboutText: "Our rich history and values make us proud of our heritage.",
        home: "Home",
        heritage: "Heritage",
        family: "Family Tree",
        news: "News",
        gallery: "Gallery",
        contact: "Contact"
    },
    fr: {
        heroTitle: "Bienvenue dans la tribu Zande",
        heroText: "Nous préservons notre patrimoine et notre culture et les partageons avec le monde.",
        aboutTitle: "À propos de la tribu",
        aboutText: "Notre histoire riche et nos valeurs nous rendent fiers de notre patrimoine.",
        home: "Accueil",
        heritage: "Patrimoine",
        family: "Arbre généalogique",
        news: "Actualités",
        gallery: "Galerie",
        contact: "Contact"
    },
    znd: {
        heroTitle: "Bari na Zande Tribe",
        heroText: "Ti we kɔlɔ heritage na culture ti ma zua dunia.",
        aboutTitle: "Na Tribe",
        aboutText: "Ti heritage na history ti ma fɛrɛ.",
        home: "Home",
        heritage: "Heritage",
        family: "Family Tree",
        news: "News",
        gallery: "Gallery",
        contact: "Contact"
    }
};

langSwitcher.addEventListener('change', () => {
    const lang = langSwitcher.value;
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
});

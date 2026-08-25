const translations = {
    en: {
        title: "Special Gift for You 🎁",
        description: "A special gift is waiting for you to discover! Press to see the special message!",
        settings: "Website Settings",
        music: "Music Settings",
        backgroundMusic: "Background Music:",
        countdown: "Countdown Settings",
        countdownTime: "Countdown Time:",
        matrix: "Matrix Rain Effect Settings",
        matrixText: "Matrix main text:",
        matrixColor1: "Matrix color 1:",
        matrixColor2: "Matrix color 2:",
        sequence: "Main Text Settings",
        sequenceText: "Main text content:",
        sequenceColor: "Main text color:",
        gift: "Animated Image Settings",
        giftImage: "Animated Image (optional):",
        enableBook: "Show book:",
        book: "Book Page Settings",
        enableHeart: "Show heart effect:",
        apply: "Apply Settings",
        fullscreen: "Fullscreen",
        copyLink: "📋 Copy Link",
        viewWebsite: "🔗 View Website",
        close: "✖ Close",
        error: "❌ An error occurred!",
        invalidPage: "❌ Invalid page structure! Currently {pages} pages. Please add or remove 1 page for valid structure.",
        uploading: "📤 Loading pages...",
        creating: "🌐 Preparing gift...",
        free: "FREE",
        heartQr: "❤️ Create heart QR",
        heartQrCopy: "✅ Heart QR link copied!",
        copyShare: "📋 Copy link",
        copied: "✅ Copied!",
        copyToClipboard: "📋 Link copied to clipboard!",
        copyFail: "❌ Cannot copy link!",
        pageTitleCover: "Page {num} (Start - Front Cover)",
        pageTitleEnd: "Page {num} (End - Back Cover)",
        pageTitle: "Page {num}",
        imageLabel: "Image:",
        coverPlaceholder: "Book Cover",
        pagePlaceholder: "Page {num}",
        noImageAlt: "No image yet - {placeholder}",
        contentLabel: "Content:",
        contentPlaceholder: "Enter content for page {num}",
        addNewPage: "➕ Add New Page",
        emptyPage: "Empty page",
        endOfBook: "End of book",
        noteSequence: "Note: Please separate words with | and don't make a line too long",
        on: "On",
        off: "Off",
        sec3: "3 seconds",
        sec5: "5 seconds",
        sec10: "10 seconds",
        noGif: "None",
        colorTheme: "Choose color:",
        settingsHint: "click here to customize settings",
        pinkTheme: "Sweet Pink",
        blueTheme: "Cool Blue",
        purpleTheme: "Dreamy Purple",
        customTheme: "Custom Color",
    }
};

function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.title = translations[lang].title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', translations[lang].description);

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.setAttribute('placeholder', translations[lang][key]);
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const lang = 'en'; 
    localStorage.setItem('lang', lang);
    setLanguage(lang);
    const langBtn = document.getElementById('langSwitchBtn');
    if (langBtn) langBtn.style.display = 'none';
});

function t(key, vars = {}) {
    const lang = 'en';
    let str = (translations[lang] && translations[lang][key]) || key;
    Object.keys(vars).forEach(k => {
        str = str.replace(`{${k}}`, vars[k]);
    });
    return str;
}


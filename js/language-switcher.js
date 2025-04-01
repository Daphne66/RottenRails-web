let currentLanguage = localStorage.getItem('language') || 'es';

function switchLanguage() {
    currentLanguage = currentLanguage === 'es' ? 'en' : 'es';
    localStorage.setItem('language', currentLanguage);
    applyTranslations();
    updateLanguageButton();
}

function updateLanguageButton() {
    const langButton = document.getElementById('language-switcher');
    langButton.textContent = currentLanguage.toUpperCase();
}

function applyTranslations() {
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage][key]) {
            if (element.tagName === 'INPUT' && element.type === 'submit') {
                element.value = translations[currentLanguage][key];
            } else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[currentLanguage][key];
            } else {
                element.textContent = translations[currentLanguage][key];
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    updateLanguageButton();
});
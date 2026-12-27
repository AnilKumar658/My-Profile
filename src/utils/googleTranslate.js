/**
 * Applies Google Translate widget cookie and combo trigger for full-DOM fallback translation.
 */
export function applyGoogleTranslation(targetLang) {
  try {
    const cookieVal = targetLang === "en" ? "/en/en" : `/en/${targetLang}`;
    document.cookie = `googtrans=${cookieVal}; path=/;`;
    const hostname = window.location.hostname;
    if (hostname && hostname !== "localhost") {
      document.cookie = `googtrans=${cookieVal}; path=/; domain=${hostname};`;
      document.cookie = `googtrans=${cookieVal}; path=/; domain=.${hostname};`;
    }

    const triggerCombo = () => {
      const combo = document.querySelector(".goog-te-combo");
      if (combo) {
        combo.value = targetLang;
        combo.dispatchEvent(new Event("change"));
        return true;
      }
      return false;
    };

    if (!triggerCombo()) {
      let attempts = 0;
      const interval = setInterval(() => {
        attempts++;
        if (triggerCombo() || attempts > 20) {
          clearInterval(interval);
        }
      }, 150);
    }
  } catch (e) {
    console.warn("Auto-translate trigger exception:", e);
  }
}

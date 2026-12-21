(() => {
  "use strict";

  const MEASUREMENT_ID = "G-V9E4VL45C1";
  const STORAGE_KEY = "gmdev.analytics.consent.v1";
  const DISABLE_KEY = `ga-disable-${MEASUREMENT_ID}`;

  const IS_PRODUCTION =
    window.location.protocol === "https:" &&
    window.location.hostname === "jgmdevelopers.github.io";

  const DENIED = {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };

  let initialized = false;
  let notice = null;
  let preference = readPreference();

  function readPreference() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);

      return ["granted", "denied"].includes(value) ? value : null;
    } catch {
      return null;
    }
  }

  function savePreference(value) {
    preference = value;

    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // La preferencia queda limitada a esta página.
    }
  }

  function safeReferrer() {
    try {
      return document.referrer ? new URL(document.referrer).origin : "";
    } catch {
      return "";
    }
  }

  function enableAnalytics() {
    if (!IS_PRODUCTION || preference !== "granted" || initialized) {
      return;
    }

    initialized = true;

    window[DISABLE_KEY] = false;
    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    window.gtag("consent", "default", DENIED);

    window.gtag("consent", "update", {
      ...DENIED,
      analytics_storage: "granted",
    });

    window.gtag("js", new Date());

    window.gtag("config", MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: window.location.origin + window.location.pathname,
      page_referrer: safeReferrer(),
    });

    const script = document.createElement("script");

    script.async = true;
    script.src =
      "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;

    script.referrerPolicy = "origin";

    document.head.appendChild(script);
  }

  function clearAnalyticsCookies() {
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim();

      if (name === "_ga" || name.startsWith("_ga_")) {
        document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax; Secure`;

        document.cookie =
          `${name}=; Max-Age=0; Path=/; ` +
          `Domain=${window.location.hostname}; ` +
          "SameSite=Lax; Secure";
      }
    }
  }

  function closeNotice() {
    if (notice) {
      notice.remove();
      notice = null;
    }
  }

  function acceptAnalytics() {
    savePreference("granted");
    closeNotice();
    enableAnalytics();
  }

  function rejectAnalytics() {
    const wasInitialized = initialized;

    savePreference("denied");

    window[DISABLE_KEY] = true;

    if (wasInitialized && typeof window.gtag === "function") {
      window.gtag("consent", "update", DENIED);
    }

    clearAnalyticsCookies();
    closeNotice();

    if (wasInitialized) {
      window.location.reload();
    }
  }

  function openPreferences(focus = false) {
    if (notice) {
      if (focus) {
        notice.querySelector("button")?.focus();
      }
      return;
    }

    notice = document.createElement("aside");
    notice.className = "gm-analytics-notice";

    notice.setAttribute("aria-label", "Preferencias de analítica");

    notice.innerHTML = `
      <h2>Preferencias de privacidad</h2>

      <p>
        Utilizamos Google Analytics para conocer cómo
        se visita GM.DEV. La analítica es opcional y
        solo se activa si la aceptás.
      </p>

      <a href="/privacidad.html">
        Más información sobre privacidad
      </a>

      <div class="gm-analytics-actions">
        <button type="button" data-choice="denied">
          Rechazar analítica
        </button>
        <button type="button" data-choice="granted">
          Aceptar analítica
        </button>
      </div>
    `;

    notice
      .querySelector('[data-choice="granted"]')
      .addEventListener("click", acceptAnalytics);

    notice
      .querySelector('[data-choice="denied"]')
      .addEventListener("click", rejectAnalytics);

    document.body.appendChild(notice);

    if (focus) {
      notice.querySelector("button").focus();
    }
  }

  function addFooterPreferences() {
    const footer = document.querySelector("footer .footer-inner");

    if (!footer) {
      return;
    }

    const button = document.createElement("button");

    button.type = "button";
    button.className = "gm-analytics-settings";
    button.textContent = "Preferencias de privacidad";

    button.addEventListener("click", () => {
      openPreferences(true);
    });

    footer.appendChild(button);
  }

  function initialize() {
    window[DISABLE_KEY] = preference !== "granted";

    addFooterPreferences();

    if (preference === "granted") {
      enableAnalytics();
    } else if (preference === null) {
      openPreferences();
    }
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY && event.key !== null) {
      return;
    }

    const previous = preference;
    preference = readPreference();

    if (previous === "granted" && preference !== "granted") {
      window[DISABLE_KEY] = true;
      clearAnalyticsCookies();
      window.location.reload();
    } else if (preference === "granted") {
      closeNotice();
      enableAnalytics();
    } else if (preference === "denied") {
      closeNotice();
    } else {
      openPreferences();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();

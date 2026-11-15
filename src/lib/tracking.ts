declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

// Envoie un événement GTM, seulement si les cookies ont été acceptés (même règle que CookieBanner et TrackedCta)
export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  try {
    if (localStorage.getItem('cookie-consent') !== 'accepted') return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
  } catch {
    // Stockage indisponible : pas de suivi
  }
}

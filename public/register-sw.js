if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(err => {
      console.warn("Service worker registration failed:", err);
    });
    if (localStorage.getItem("offlineOnly") !== "1") fetch("/current-version.txt", {
      cache: "no-store"
    }).catch(() => {});
  });
}
const confirmationPath = /^\/(?:checkout\/(?:p\/[^/]+\/)?|gp\/buy\/)thankyou(?:\/|$)/;
const navigation = performance.getEntriesByType("navigation")[0];

if (confirmationPath.test(location.pathname) && navigation?.type === "navigate") {
  chrome.runtime.sendMessage({ type: "order-confirmed" });
}

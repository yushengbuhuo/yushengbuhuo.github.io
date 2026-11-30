const demo = document.querySelector("[data-talktown-demo]");
const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
const config = window.SITE_CONFIG;
const address = local ? config?.talktownLocalDemoUrl : config?.talktownDemoUrl;

if (demo && address) {
  try {
    const url = new URL(address);
    const localHttp = local && url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if ((url.protocol === "https:" || localHttp) && !url.username && !url.password) {
      demo.href = url.href;
      demo.removeAttribute("aria-disabled");
    }
  } catch {
    // Keep the link disabled until an absolute URL is configured.
  }
}

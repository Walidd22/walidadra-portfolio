// walidadra.dev: serve the static site; a folder URL ("/", "/projects/") gets its index.html,
// which Workers static assets don't do on their own with html_handling "none".
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.endsWith('/')) {
      url.pathname += 'index.html';
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};

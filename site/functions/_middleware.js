const PRODUCTION_ORIGIN = "https://amamentacao.doutoraescola.com.br";

const REMOVED_PAGES = {
  "/laserterapia-amamentacao-campinas/": "/consultoria-amamentacao-campinas/",
  "/blog/laserterapia-na-amamentacao-fissuras-e-dores/": "/blog/fissura-no-mamilo-causas-e-cuidados/",
};

function isSitemapPath(pathname) {
  return pathname === "/sitemap-index.xml" || pathname.startsWith("/sitemap-");
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();

  if (host === "www.guaciarainstituto.com.br") {
    url.hostname = "guaciarainstituto.com.br";
    return Response.redirect(url.toString(), 301);
  }

  const movedTo = REMOVED_PAGES[url.pathname.replace(/\/?$/, "/")];
  if (movedTo) {
    url.pathname = movedTo;
    return Response.redirect(url.toString(), 301);
  }

  const last = url.pathname.split("/").pop() || "";
  const hasExtension = last.includes(".");
  if (url.pathname !== "/" && !url.pathname.endsWith("/") && !hasExtension) {
    url.pathname += "/";
    return Response.redirect(url.toString(), 301);
  }

  const response = await context.next();
  const isPreview = host.endsWith(".pages.dev");
  if (!isPreview) return response;

  const rewriteHost = url.pathname === "/robots.txt" || isSitemapPath(url.pathname);
  const headers = new Headers(response.headers);
  if (!rewriteHost) headers.set("X-Robots-Tag", "noindex, nofollow");

  if (!rewriteHost) {
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  const previewOrigin = `https://${host}`;
  const text = (await response.text()).split(PRODUCTION_ORIGIN).join(previewOrigin);
  headers.delete("content-length");
  return new Response(text, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

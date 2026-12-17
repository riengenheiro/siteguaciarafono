export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();

  if (host === "www.guaciarainstituto.com.br") {
    url.hostname = "guaciarainstituto.com.br";
    return Response.redirect(url.toString(), 301);
  }

  const last = url.pathname.split("/").pop() || "";
  const hasExtension = last.includes(".");
  if (url.pathname !== "/" && !url.pathname.endsWith("/") && !hasExtension) {
    url.pathname += "/";
    return Response.redirect(url.toString(), 301);
  }

  const response = await context.next();
  if (!host.endsWith(".pages.dev")) return response;

  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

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

  return context.next();
}

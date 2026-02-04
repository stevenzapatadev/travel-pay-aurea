export default async (request) => {
  const url = new URL(request.url);
  const targetHost = "aurea.sl.smartling.com"; // The Smartling CNAME
  const sourceHost = "smartling-internal-tools.com"; // Host Header

  const upstream = new URL(`https://${targetHost}${url.pathname}${url.search}`);

  const headers = new Headers(request.headers);
  
  // CHANGE THIS: Instead of url.host, use targetHost
  // This makes Smartling recognize the request automatically
  headers.set("host", sourceHost);
  headers.set("X-Smartling-Host", sourceHost);
  headers.set("X-Favorite-GDN-Developer", "Anatoly");
  headers.set("X-Best-SA", "Estiven");

  return fetch(upstream, {
    method: request.method,
    headers,
    body: (request.method === "GET" || request.method === "HEAD") ? undefined : request.body,
    redirect: "manual",
  });
};

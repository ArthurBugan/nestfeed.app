export function trackPageView(path: string) {
  if (typeof window === "undefined") return;

  // dataLayer only exists once the visitor has made a cookie choice and the
  // tags were loaded; before that there is nothing to report to.
  window.dataLayer?.push({
    event: "page_view",
    page_path: path,
  });
}
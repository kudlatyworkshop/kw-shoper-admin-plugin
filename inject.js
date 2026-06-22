// Sprawdź czy URL zawiera /admin
if (window.location.pathname.startsWith("/admin")) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.type = "text/css";
  link.href = "https://shoper.kudlatyworkshop.com/styles/admin.css";

  // document_start = head może jeszcze nie istnieć, czekamy na DOM
  const inject = () => {
    (document.head || document.documentElement).appendChild(link);
  };

  if (document.head) {
    inject();
  } else {
    document.addEventListener("DOMContentLoaded", inject, { once: true });
  }
}

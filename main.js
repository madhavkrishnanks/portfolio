
(function () {
  "use strict";
  var cb = document.getElementById("theme");
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "dark") cb.checked = true;
    if (saved === "light") cb.checked = false;
  } catch (e) {}
  cb.addEventListener("change", function () {
    try { localStorage.setItem("theme", cb.checked ? "dark" : "light"); } catch (e) {}
  });

  function route() {
    var open = /^#case-/.test(location.hash || "");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      var el = document.querySelector(location.hash);
      if (el) el.scrollTop = 0;
    }
  }
  window.addEventListener("hashchange", route);
  window.addEventListener("DOMContentLoaded", route);

  var f = document.getElementById("chform");
  if (f) f.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var g = function (n) { var el = f.elements[n]; return el ? el.value.trim() : ""; };
    if (!g("q")) { f.elements.q.focus(); return; }
    var nl = String.fromCharCode(10);
    var body = "Problem:" + nl + g("q") + nl + nl +
      "From: " + (g("name") || "anonymous") + nl +
      "Reach me at: " + (g("contact") || "-") + nl +
      "Link: " + (g("link") || "-");
    var gmailUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      encodeURIComponent(f.dataset.mail) +
      "&su=" + encodeURIComponent("A problem for you" + (g("name") ? " \u2014 " + g("name") : "")) +
      "&body=" + encodeURIComponent(body);
    window.open(gmailUrl, "_blank", "noopener");
  });
})();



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
})();


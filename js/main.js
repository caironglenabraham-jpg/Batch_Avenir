/* ==========================================================================
   BATCH AVENIR — site behaviour
   - mobile navigation toggle
   - graceful image placeholders for assets not yet uploaded
   - active nav highlighting
   - subtle scroll reveal (respects prefers-reduced-motion)
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- Active navigation state ---------- */
  var here = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#primary-nav a").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === here) link.setAttribute("aria-current", "page");
  });

  /* ---------- Image placeholders ----------
     Every <img data-fallback="Label"> that fails to load is replaced with a
     labelled placeholder, so the layout stays intact until the real asset
     is uploaded to assets/img/.
  ------------------------------------------------------------------------- */
  function makePlaceholder(label) {
    var box = document.createElement("div");
    box.className = "media-placeholder";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", label + " — image not yet uploaded");

    var mark = document.createElement("span");
    mark.className = "media-placeholder__mark";
    mark.textContent = "Image pending";

    var text = document.createElement("span");
    text.className = "media-placeholder__label";
    text.textContent = label;

    box.appendChild(mark);
    box.appendChild(text);
    return box;
  }

  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    function swap() {
      if (img.dataset.swapped === "1") return;
      img.dataset.swapped = "1";
      var holder = img.parentElement;
      if (holder) holder.replaceChild(makePlaceholder(img.dataset.fallback), img);
    }
    img.addEventListener("error", swap);
    if (img.complete && img.naturalWidth === 0) swap();
  });

  /* ---------- Scroll reveal ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(".reveal");

  if (!reduce && "IntersectionObserver" in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

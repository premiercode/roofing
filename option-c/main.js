/* Option C: Material showroom. Small, dependency-free enhancements. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var VIDEO_SRC = "../assets/video/storm-clouds-720.mp4";
  var POSTER_SRC = "../assets/video/storm-clouds-poster.webp";

  /* ---- Hero storm figure: autoplay only without reduced motion, with a pause/play toggle ---- */
  var heroVideo = document.querySelector(".storm-fig__video");
  var toggle = document.querySelector("[data-video-toggle]");
  var toggleLabel = toggle ? toggle.querySelector("[data-toggle-label]") : null;

  function setToggle(paused) {
    if (!toggle) return;
    toggle.setAttribute("aria-pressed", paused ? "true" : "false");
    toggleLabel.textContent = paused ? "Play the storm video" : "Pause the storm video";
  }

  if (heroVideo) {
    heroVideo.muted = true;
    if (!reduceMotion.matches) {
      var p = heroVideo.play();
      if (p && p.catch) p.catch(function () { setToggle(true); });
      setToggle(false);
    } else {
      setToggle(true);
    }
    heroVideo.addEventListener("pause", function () { setToggle(true); });
    heroVideo.addEventListener("play", function () { setToggle(false); });
  }

  if (toggle && heroVideo) {
    toggle.addEventListener("click", function () {
      if (heroVideo.paused) {
        var p = heroVideo.play();
        if (p && p.catch) p.catch(function () { setToggle(true); });
      } else {
        heroVideo.pause();
      }
    });
  }

  /* ---- Dialog: create the video on open, remove it on close ---- */
  var dialog = document.getElementById("storm-dialog");
  var openBtn = document.querySelector("[data-dialog-open]");
  var closeBtn = document.querySelector("[data-dialog-close]");
  var body = document.querySelector("[data-dialog-body]");

  if (dialog && openBtn && typeof dialog.showModal === "function") {
    openBtn.addEventListener("click", function () {
      var v = document.createElement("video");
      v.src = VIDEO_SRC;
      v.poster = POSTER_SRC;
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.controls = true;
      v.setAttribute("playsinline", "");
      v.setAttribute("aria-label", "Time-lapse of storm clouds moving across an open sky");
      body.appendChild(v);
      if (heroVideo && !heroVideo.paused) heroVideo.pause();
      dialog.showModal();
      if (!reduceMotion.matches) {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      }
      closeBtn.focus();
    });

    function removeDialogVideo() {
      var v = body.querySelector("video");
      if (!v) return;
      v.pause();
      v.removeAttribute("src");
      try { v.load(); } catch (err) { /* ignore */ }
      v.remove();
    }

    closeBtn.addEventListener("click", function () { dialog.close(); });

    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", function () {
      removeDialogVideo();
      openBtn.focus();
    });
  } else if (openBtn) {
    openBtn.hidden = true;
  }

  /* ---- Swatches: toggle the installed view (hover handled in CSS) ---- */
  document.querySelectorAll("[data-swatch]").forEach(function (swatch) {
    var btn = swatch.querySelector(".swatch__btn");
    if (!btn) return;
    var on = btn.getAttribute("data-on") || "Show the close-up";
    var off = btn.getAttribute("data-off") || btn.textContent;
    btn.addEventListener("click", function () {
      var pressed = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", pressed ? "false" : "true");
      btn.textContent = pressed ? off : on;
      swatch.classList.toggle("is-installed", !pressed);
    });
  });

  /* ---- Quiet reveal on scroll ---- */
  var reveals = document.querySelectorAll(".reveal");
  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---- Preview form: never sends anything ---- */
  var form = document.getElementById("inspection-form");
  var status = document.querySelector("[data-form-status]");
  var submitBtn = document.querySelector("[data-preview-submit]");
  function previewOnly(e) {
    if (e) e.preventDefault();
    if (status) {
      status.textContent = "";
      window.setTimeout(function () { status.textContent = "Preview only. Nothing was sent."; }, 50);
    }
  }
  if (form) form.addEventListener("submit", previewOnly);
  if (submitBtn) submitBtn.addEventListener("click", previewOnly);
})();

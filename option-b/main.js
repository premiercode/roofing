/* Option B: "Trusted local contractor". Progressive enhancement only.
   Without this file every section, the poster image and the form remain fully visible. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Hero video: autoplay only without reduced motion, with a pause control ---------- */
  var video = document.querySelector(".hero-video");
  var toggle = document.querySelector(".video-toggle");
  var toggleLabel = toggle ? toggle.querySelector(".video-toggle-label") : null;

  function setToggle(paused) {
    if (!toggle) return;
    toggle.dataset.paused = paused ? "true" : "false";
    toggleLabel.textContent = paused ? "Play storm video" : "Pause storm video";
  }

  function playVideo() {
    if (!video) return;
    var p = video.play();
    if (p && typeof p.catch === "function") {
      p.catch(function () { setToggle(true); });
    }
    setToggle(false);
  }

  function pauseVideo() {
    if (!video) return;
    video.pause();
    setToggle(true);
  }

  if (video && toggle) {
    toggle.hidden = false;
    video.muted = true;

    if (reducedMotion.matches) {
      setToggle(true);
    } else {
      playVideo();
    }

    toggle.addEventListener("click", function () {
      if (video.paused) { playVideo(); } else { pauseVideo(); }
    });

    var onMotionChange = function (e) { if (e.matches) pauseVideo(); };
    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change", onMotionChange);
    } else if (reducedMotion.addListener) {
      reducedMotion.addListener(onMotionChange);
    }
  }

  /* ---------- Storm loop dialog: create the video on open, remove it on close ---------- */
  var dialog = document.getElementById("video-dialog");
  var stage = document.getElementById("dialog-stage");
  var openers = document.querySelectorAll("[data-open-dialog]");
  var closers = document.querySelectorAll("[data-close-dialog]");
  var lastFocus = null;
  var heroWasPlaying = false;

  function openDialog() {
    if (!dialog || typeof dialog.showModal !== "function") return;
    lastFocus = document.activeElement;
    heroWasPlaying = !!(video && !video.paused);
    if (heroWasPlaying) video.pause();

    var v = document.createElement("video");
    v.src = "../assets/video/storm-clouds-720.mp4";
    v.poster = "../assets/video/storm-clouds-poster.webp";
    v.muted = true;
    v.loop = true;
    v.controls = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("width", "1280");
    v.setAttribute("height", "720");
    v.setAttribute("aria-label", "Time-lapse of storm clouds moving across an open sky");
    stage.appendChild(v);

    dialog.showModal();
    if (!reducedMotion.matches) {
      var p = v.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    }
  }

  function closeDialog() {
    if (dialog && dialog.open) dialog.close();
  }

  if (dialog) {
    openers.forEach(function (btn) { btn.addEventListener("click", openDialog); });
    closers.forEach(function (btn) { btn.addEventListener("click", closeDialog); });

    // Click on the backdrop closes too.
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeDialog();
    });

    // Fires for Esc, the close button and backdrop clicks.
    dialog.addEventListener("close", function () {
      var v = stage.querySelector("video");
      if (v) {
        v.pause();
        v.removeAttribute("src");
        v.load();
        v.remove();
      }
      if (heroWasPlaying && video && !reducedMotion.matches) playVideo();
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    });
  }

  /* ---------- Reveal: ledger rules draw in. Only rules animate; content is never hidden. ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Preview form: never sends anything ---------- */
  var form = document.getElementById("inspect-form");
  var submit = document.getElementById("form-submit");
  var status = document.getElementById("form-status");

  function previewOnly(e) {
    if (e) e.preventDefault();
    status.textContent = "";
    // Re-set after a tick so screen readers announce repeat clicks.
    window.setTimeout(function () {
      status.textContent = "Preview only. Nothing was sent.";
    }, 50);
  }

  if (form && submit && status) {
    form.addEventListener("submit", previewOnly);
    submit.addEventListener("click", previewOnly);
  }
})();

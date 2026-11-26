/* Option A — "Storm to shelter". No frameworks, no third-party scripts. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduced = reduceMQ.matches;

  /* ---------- Hero storm loop: autoplay only without reduced motion ---------- */
  var video = document.querySelector(".hero__video");
  var toggle = document.getElementById("heroToggle");

  function setToggle(playing) {
    if (!toggle) return;
    toggle.classList.toggle("is-paused", !playing);
    toggle.querySelector(".video-btn__label").textContent = playing ? "Pause storm loop" : "Play storm loop";
  }

  if (video && toggle) {
    toggle.hidden = false;
    setToggle(false);

    var tryPlay = function () {
      var p = video.play();
      if (p && typeof p.then === "function") {
        p.then(function () { setToggle(true); }).catch(function () { setToggle(false); });
      } else {
        setToggle(!video.paused);
      }
    };

    var wantPlay = !reduced;
    if (wantPlay) {
      video.preload = "auto";
      tryPlay();
    }

    toggle.addEventListener("click", function () {
      wantPlay = video.paused;
      if (wantPlay) { tryPlay(); } else { video.pause(); setToggle(false); }
    });

    /* Save battery: pause the loop while the hero is off screen, resume only if the visitor wants it */
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) { if (!video.paused) video.pause(); }
          else if (wantPlay && video.paused) { tryPlay(); }
        });
      }, { threshold: 0 }).observe(video);
    }
  }

  /* ---------- Storm loop dialog: the <video> exists only while open ---------- */
  var dialog = document.getElementById("stormDialog");
  var openBtn = document.getElementById("openStorm");
  var closeBtn = document.getElementById("closeStorm");
  var stage = document.getElementById("stormStage");

  if (dialog && openBtn && typeof dialog.showModal === "function") {
    openBtn.hidden = false;

    openBtn.addEventListener("click", function () {
      var v = document.createElement("video");
      v.src = "../assets/video/storm-clouds-720.mp4";
      v.poster = "../assets/video/storm-clouds-poster.webp";
      v.muted = true;
      v.loop = true;
      v.controls = true;
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      v.setAttribute("aria-label", "Time-lapse of storm clouds moving across an open sky");
      v.width = 1280;
      v.height = 720;
      stage.appendChild(v);
      dialog.showModal();
      if (!reduced) { v.play().catch(function () {}); }
    });

    closeBtn.addEventListener("click", function () { dialog.close(); });

    /* Click on the backdrop closes too */
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) { dialog.close(); }
    });

    /* Esc fires "cancel" then "close"; either way, tear the video down */
    dialog.addEventListener("close", function () {
      var v = stage.querySelector("video");
      if (v) {
        v.pause();
        v.removeAttribute("src");
        v.load();
        v.remove();
      }
      openBtn.focus();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Daylight bar fallback (no scroll timelines, or reduced motion) ---------- */
  var hasTimeline = window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()");
  if (!hasTimeline || reduced) {
    var ticking = false;
    var update = function () {
      var max = root.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      root.style.setProperty("--dl", p.toFixed(4));
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Close the mobile menu after choosing a link ---------- */
  var menu = document.querySelector(".menu");
  if (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) { menu.removeAttribute("open"); }
    });
    // Close the menu when focus leaves it, so focus never lands on content hidden under the panel
    menu.addEventListener("focusout", function () {
      // Check one tick later: Safari doesn't focus links on click, so relatedTarget can be null mid-click
      setTimeout(function () {
        if (menu.hasAttribute("open") && !menu.contains(document.activeElement)) { menu.removeAttribute("open"); }
      }, 0);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.hasAttribute("open")) {
        var inside = menu.contains(document.activeElement);
        menu.removeAttribute("open");
        if (inside) { menu.querySelector("summary").focus(); }
      }
    });
  }

  /* ---------- Preview form: never sends anything ---------- */
  var form = document.getElementById("inspectionForm");
  var submit = document.getElementById("formSubmit");
  var status = document.getElementById("formStatus");
  function preview(e) {
    if (e) { e.preventDefault(); }
    status.textContent = "";
    window.setTimeout(function () { status.textContent = "Preview only. Nothing was sent."; }, 50);
  }
  if (form && submit && status) {
    form.addEventListener("submit", preview);
    submit.addEventListener("click", preview);
  }
})();

(function () {
  /* ---------- mobile navigation drawer ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var drawer = document.getElementById("mobile-nav");
  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      var isOpen = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- live menu inside the hero phone ---------- */
  var screen = document.querySelector(".device-screen");
  if (screen && screen.dataset.src) {
    var vp = screen.querySelector(".device-viewport");
    var PHONE_W = 390; // real mobile CSS width the menu is rendered at
    var frame = document.createElement("iframe");
    frame.title = "منيو مشويات الباشا — معاينة حية";
    frame.loading = "lazy";

    var fitPhone = function () {
      var scale = vp.clientWidth / PHONE_W;
      frame.style.width = PHONE_W + "px";
      frame.style.height = vp.clientHeight / scale + "px";
      frame.style.transform = "scale(" + scale + ")";
    };

    frame.addEventListener("load", function () {
      vp.classList.add("is-live");
    });

    var startPhone = function () {
      if (frame.src) return;
      frame.src = screen.dataset.src;
      vp.appendChild(frame);
      fitPhone();
    };

    if ("IntersectionObserver" in window) {
      var po = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          startPhone();
          po.disconnect();
        }
      });
      po.observe(screen);
    } else {
      startPhone();
    }

    window.addEventListener("resize", function () {
      if (frame.src) fitPhone();
    });
  }

  /* ---------- lazy scaled live previews ---------- */
  var shots = [].slice.call(document.querySelectorAll(".shot"));

  function fit(el) {
    var f = el.querySelector("iframe");
    if (!f) return;
    var body = el.querySelector(".shot-body");
    var w = body.clientWidth || 1;
    var base = parseFloat(el.dataset.w) || 1440;
    var h = parseFloat(el.dataset.h) || 900;
    f.style.width = base + "px";
    f.style.height = h + "px";
    f.style.transform = "scale(" + w / base + ")";
  }

  function removeSkeleton(el) {
    var sk = el.querySelector(".skeleton");
    if (sk) sk.remove();
  }

  function load(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    var f = document.createElement("iframe");
    f.src = el.dataset.src;
    f.loading = "lazy";
    f.setAttribute("scrolling", "no");
    f.setAttribute("title", el.dataset.title || "");
    f.setAttribute("tabindex", "-1");
    f.setAttribute("aria-hidden", "true");
    var fallbackTimer = setTimeout(function () {
      removeSkeleton(el);
    }, 6000);
    f.addEventListener("load", function () {
      clearTimeout(fallbackTimer);
      removeSkeleton(el);
    });
    el.querySelector(".shot-body").appendChild(f);
    el._fit = function () {
      fit(el);
    };
    el._fit();
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            load(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "420px 0px" },
    );
    shots.forEach(function (s) {
      io.observe(s);
    });
  } else {
    shots.forEach(load);
  }

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      shots.forEach(function (s) {
        s._fit && s._fit();
      });
    }, 120);
  });

  /* ---------- scroll reveal ---------- */
  var rev = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            ro.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    [].forEach.call(rev, function (el, i) {
      el.style.transitionDelay = (i % 3) * 70 + "ms";
      ro.observe(el);
    });
  } else {
    [].forEach.call(rev, function (el) {
      el.classList.add("in");
    });
  }
})();

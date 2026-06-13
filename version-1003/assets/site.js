(function () {
  function ready(callback) {
    if (document.readyState !== "loading") {
      callback();
      return;
    }
    document.addEventListener("DOMContentLoaded", callback);
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        existing.addEventListener("load", resolve, { once: true });
        if (window.Hls) {
          resolve();
        }
        return;
      }

      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  function attachHls(video) {
    if (video.dataset.ready === "true") {
      return Promise.resolve();
    }

    var source = video.dataset.hls;
    video.dataset.ready = "true";

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = source;
      return Promise.resolve();
    }

    function bindWithHls() {
      if (window.Hls && window.Hls.isSupported()) {
        var hls = new window.Hls({
          enableWorker: true,
          lowLatencyMode: true
        });

        hls.loadSource(source);
        hls.attachMedia(video);
        video._hls = hls;

        return new Promise(function (resolve) {
          video.addEventListener("canplay", resolve, { once: true });
          setTimeout(resolve, 1200);
        });
      }

      video.src = source;
      return Promise.resolve();
    }

    if (window.Hls) {
      return bindWithHls();
    }

    return loadScript("https://cdn.jsdelivr.net/npm/hls.js@latest").then(bindWithHls).catch(function () {
      video.src = source;
    });
  }

  ready(function () {
    var toggle = document.querySelector("[data-menu-toggle]");
    var mobileNav = document.querySelector("[data-mobile-nav]");

    if (toggle && mobileNav) {
      toggle.addEventListener("click", function () {
        mobileNav.classList.toggle("open");
      });
    }

    var hero = document.querySelector("[data-hero]");
    if (hero) {
      var slides = Array.from(hero.querySelectorAll(".hero-slide"));
      var dots = Array.from(hero.querySelectorAll(".hero-dot"));
      var current = 0;

      function show(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach(function (slide, slideIndex) {
          slide.classList.toggle("active", slideIndex === current);
        });
        dots.forEach(function (dot, dotIndex) {
          dot.classList.toggle("active", dotIndex === current);
        });
      }

      var next = hero.querySelector("[data-hero-next]");
      var prev = hero.querySelector("[data-hero-prev]");

      if (next) {
        next.addEventListener("click", function () {
          show(current + 1);
        });
      }

      if (prev) {
        prev.addEventListener("click", function () {
          show(current - 1);
        });
      }

      dots.forEach(function (dot, index) {
        dot.addEventListener("click", function () {
          show(index);
        });
      });

      if (slides.length > 1) {
        setInterval(function () {
          show(current + 1);
        }, 5000);
      }

      show(0);
    }

    document.querySelectorAll("[data-filter-scope]").forEach(function (scope) {
      var queryInput = scope.querySelector("[data-search]");
      var typeSelect = scope.querySelector("[data-filter-type]");
      var yearSelect = scope.querySelector("[data-filter-year]");
      var cards = Array.from(scope.querySelectorAll("[data-card]"));
      var empty = scope.querySelector("[data-empty]");

      function normalize(value) {
        return String(value || "").toLowerCase().trim();
      }

      function applyFilters() {
        var query = normalize(queryInput && queryInput.value);
        var type = normalize(typeSelect && typeSelect.value);
        var year = normalize(yearSelect && yearSelect.value);
        var visible = 0;

        cards.forEach(function (card) {
          var haystack = normalize([
            card.dataset.title,
            card.dataset.type,
            card.dataset.year,
            card.dataset.region,
            card.dataset.tags
          ].join(" "));
          var ok = true;

          if (query && haystack.indexOf(query) === -1) {
            ok = false;
          }

          if (type && normalize(card.dataset.type).indexOf(type) === -1 && normalize(card.dataset.tags).indexOf(type) === -1) {
            ok = false;
          }

          if (year && normalize(card.dataset.year) !== year) {
            ok = false;
          }

          card.hidden = !ok;
          if (ok) {
            visible += 1;
          }
        });

        if (empty) {
          empty.classList.toggle("show", visible === 0);
        }
      }

      [queryInput, typeSelect, yearSelect].forEach(function (control) {
        if (control) {
          control.addEventListener("input", applyFilters);
          control.addEventListener("change", applyFilters);
        }
      });

      applyFilters();
    });

    document.querySelectorAll(".player-shell").forEach(function (shell) {
      var video = shell.querySelector("video[data-hls]");
      var button = shell.querySelector(".play-overlay");

      if (!video) {
        return;
      }

      function playVideo() {
        attachHls(video).then(function () {
          var result = video.play();
          if (result && typeof result.catch === "function") {
            result.catch(function () {});
          }
        });
      }

      if (button) {
        button.addEventListener("click", function (event) {
          event.preventDefault();
          event.stopPropagation();
          playVideo();
        });
      }

      shell.addEventListener("click", function (event) {
        if (event.target === video && !video.paused) {
          return;
        }
        playVideo();
      });

      video.addEventListener("play", function () {
        shell.classList.add("is-playing");
      });

      video.addEventListener("pause", function () {
        shell.classList.remove("is-playing");
      });

      video.addEventListener("ended", function () {
        shell.classList.remove("is-playing");
      });
    });
  });
})();

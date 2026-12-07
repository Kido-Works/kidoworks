(function () {
  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  var year = document.querySelector("[data-year]");
  var form = document.querySelector("[data-form]");
  var note = document.querySelector("[data-form-note]");
  var email = "hello@kido.works";

  if (year) year.textContent = String(new Date().getFullYear());

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("nav-open", !open);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".site-nav a[href^='#']")
  );
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    if (sections.length) {
      var spy = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var id = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("is-current", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
      );
      sections.forEach(function (section) {
        spy.observe(section);
      });
    }

    var reveal = document.querySelectorAll(".reveal");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    reveal.forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  var stack = document.querySelector(".work__stack");
  if (stack) {
    var cards = Array.prototype.slice.call(stack.querySelectorAll(".case"));
    var sheets = cards.map(function (card) {
      return card.querySelector(".case__sheet");
    });
    var tiltQuery = window.matchMedia(
      "(min-width: 1000px) and (min-height: 630px)"
    );
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var tiltFrame = 0;

    // The bottom of a card is below the fold while it is the one in view.
    // Stretch every sheet to the tallest so a shorter card cannot leave the
    // one behind it showing when they stack.
    function equalizeCards() {
      var sticky = getComputedStyle(cards[0]).position === "sticky";
      cards.forEach(function (card) {
        card.style.minHeight = "";
      });
      sheets.forEach(function (sheet) {
        if (sheet) sheet.style.minHeight = "";
      });
      if (!sticky) return;
      var max = 0;
      sheets.forEach(function (sheet) {
        if (!sheet) return;
        max = Math.max(max, sheet.offsetHeight);
      });
      var height = max + "px";
      sheets.forEach(function (sheet) {
        if (sheet) sheet.style.minHeight = height;
      });
    }

    function stackCards() {
      if (!cards.length) return;
      var sticky = getComputedStyle(cards[0]).position === "sticky";
      var stickyTop = parseFloat(getComputedStyle(cards[0]).top) || 0;
      var front = 0;
      if (sticky) {
        cards.forEach(function (card, index) {
          if (card.getBoundingClientRect().top <= stickyTop + 2) front = index;
        });
      }
      cards.forEach(function (card, index) {
        card.classList.toggle("is-behind", index < front);
        card.classList.toggle("is-front", index === front && front > 0);
      });
    }

    function tiltCards() {
      tiltFrame = 0;
      stackCards();
      var flat = reduceMotion.matches || !tiltQuery.matches;
      if (flat || !cards.length) {
        sheets.forEach(function (sheet) {
          if (!sheet) return;
          sheet.style.transform = "";
          sheet.style.opacity = "";
        });
        return;
      }

      var stickyTop = parseFloat(getComputedStyle(cards[0]).top) || 0;
      var travel = Math.max(1, window.innerHeight - stickyTop);
      var offsets = cards.map(function (card) {
        return card.getBoundingClientRect().top - stickyTop;
      });

      sheets.forEach(function (sheet, index) {
        if (!sheet) return;
        var progress = Math.max(0, Math.min(1, offsets[index] / travel));
        var angle =
          index > 0 ? (index % 2 ? -7 : 7) * Math.pow(progress, 1.5) : 0;
        sheet.style.transform = angle
          ? "rotate(" + angle.toFixed(3) + "deg)"
          : "none";
        sheet.style.opacity = "";
      });
    }

    function requestTilt() {
      if (tiltFrame) return;
      tiltFrame = requestAnimationFrame(tiltCards);
    }

    function refreshStack() {
      equalizeCards();
      requestTilt();
    }

    window.addEventListener("scroll", requestTilt, { passive: true });
    window.addEventListener("resize", refreshStack);
    tiltQuery.addEventListener("change", refreshStack);
    reduceMotion.addEventListener("change", refreshStack);
    stack.querySelectorAll("img").forEach(function (img) {
      if (img.complete) return;
      img.addEventListener("load", refreshStack);
    });
    refreshStack();
  }

  document.querySelectorAll("[data-interest]").forEach(function (link) {
    link.addEventListener("click", function () {
      var select = document.querySelector("#need");
      if (select) select.value = link.getAttribute("data-interest");
    });
  });

  var faq = document.querySelector("[data-faq]");
  if (faq) {
    faq.querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        var item = button.closest(".faq__item");
        var open = item.classList.contains("is-open");
        faq.querySelectorAll(".faq__item").forEach(function (other) {
          other.classList.remove("is-open");
          other.querySelector("button").setAttribute("aria-expanded", "false");
        });
        if (!open) {
          item.classList.add("is-open");
          button.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var body = [
        "Name: " + (data.get("name") || ""),
        "Email: " + (data.get("email") || ""),
        "Organization: " + (data.get("organization") || ""),
        "Need: " + (data.get("need") || ""),
        "",
        String(data.get("message") || ""),
      ].join("\n");
      var href =
        "mailto:" +
        email +
        "?subject=" +
        encodeURIComponent("A project for Kido Works") +
        "&body=" +
        encodeURIComponent(body);
      if (note) {
        note.textContent = "Opening your email app with this note.";
      }
      window.location.href = href;
    });
  }
})();

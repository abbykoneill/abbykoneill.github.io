// Staggered page-load reveal: the title eases in first, then the rest pop up.
(function () {
  // Arriving via a link to a section (e.g. research.html#mentors): show everything
  // right away so the reader isn't dropped onto blank space while items pop in.
  if (location.hash) {
    document.documentElement.classList.remove("js-reveal");
    return;
  }

  function run() {
    var main = document.getElementById("main");
    if (!main) return;

    var title = main.querySelector(".name-row, section > h2, .post > h2");
    if (title) title.classList.add("reveal-title");

    // Any section heading after the first (e.g. "Mentors" below Research) pops in with the rest.
    var others = Array.prototype.filter.call(
      main.querySelectorAll(
        "#site-header, section > h2, #intro-text p, .intro-nav, #intro-image, section > p, .list-item, .timeline-entry, .blog-post, .post > .blog-date, .post-body, #footer"
      ),
      function (el) { return el !== title; }
    );

    var base = 0.45; // wait for the title, then start popping
    var step = 0.09; // stagger between each element

    others.forEach(function (el, i) {
      el.style.animationDelay = (base + i * step).toFixed(2) + "s";
      el.classList.add("reveal-pop");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();

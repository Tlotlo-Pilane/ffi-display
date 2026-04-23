(function () {
  var body = document.body;
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelectorAll('.nav-links a');
  var sections = Array.prototype.slice.call(document.querySelectorAll('section[id], header[id]'));
  var yearTarget = document.getElementById('year');

  if (yearTarget) {
    yearTarget.textContent = String(new Date().getFullYear());
  }

  function closeNav() {
    body.classList.remove('nav-open');
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var isOpen = body.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeNav();
    });
  });

  document.addEventListener('click', function (event) {
    if (!body.classList.contains('nav-open')) {
      return;
    }

    var nav = document.getElementById('site-nav');
    var clickedInsideNav = nav && nav.contains(event.target);
    var clickedToggle = navToggle && navToggle.contains(event.target);

    if (!clickedInsideNav && !clickedToggle) {
      closeNav();
    }
  });

  if ('IntersectionObserver' in window && sections.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }

        var id = entry.target.getAttribute('id');
        if (!id) {
          return;
        }

        navLinks.forEach(function (link) {
          var isMatch = link.getAttribute('href') === '#' + id;
          link.classList.toggle('is-active', isMatch);
        });
      });
    }, {
      rootMargin: '-45% 0px -45% 0px',
      threshold: 0
    });

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }
})();
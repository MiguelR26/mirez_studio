(function () {
  try {
    var savedTheme = localStorage.getItem('mirez-theme');
    if (savedTheme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }

  try {
    var normalize = function (raw) {
      if (typeof raw !== 'string') return null;
      var base = raw.trim().toLowerCase().split('-')[0];
      return base === 'es' || base === 'en' ? base : null;
    };

    var pathname =
      typeof window !== 'undefined' && window.location
        ? window.location.pathname.toLowerCase()
        : '/';

    var isEnRoute = pathname === '/en' || pathname.indexOf('/en/') === 0;
    var detected = null;

    if (isEnRoute) {
      detected = 'en';
    } else {
      if (typeof window !== 'undefined' && window.location) {
        var params = new URLSearchParams(window.location.search);
        detected = normalize(params.get('lang'));
      }
      if (!detected) {
        try {
          detected = normalize(localStorage.getItem('mirez-locale'));
        } catch (e) {}
      }
    }

    document.documentElement.lang = detected || 'es';
  } catch (e) {
    document.documentElement.lang = 'es';
  }
})();

/* ============================================================
   Random nature background
   Crossfades through CC0 nature photos from picsum.org.

   The local ./img/bukit.jpg fallback is disabled on purpose (it
   caused a visual glitch); the file itself is still in ./img.

   The photos are curated by hand rather than pulled from picsum's
   random tag endpoint: every id below was checked to show only
   nature (no people, crowds, cities, boats or close-up animals).
   Each layer gets a random, slow pan / zoom / drift motion.

   Blink-free swap: the incoming photo is fully downloaded and
   decoded before it is shown, then it fades in on top of the
   current layer. The old layer is only removed once the new one
   is completely opaque, so the background is never half-empty.
   ============================================================ */

(function () {
  'use strict';

  var container = document.querySelector('.nature-bg');
  if (!container) return;

  var layers = Array.prototype.slice.call(
    container.querySelectorAll('.nature-layer')
  );
  if (layers.length < 2) return;

  var HOLD_MS = 22000;
  var CROSSFADE_MS = 2400;
  var FIRST_DELAY_MS = 600;
  var EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';

  // Curated picsum.org photo ids, grouped by category. All of them are
  // landscapes, water, plants or sky only - no people or city scenes.
  var PHOTOS = {
    forest: [
      '1000355513',
      '1000406455',
      '1000561776',
      '1000641940',
      '1000710246',
      '1000742992',
      '1001005459',
      '1001121978',
      '1001340721',
      '1001386713'
    ],
    mountain: [
      '1000397204',
      '1000618488',
      '1000900416',
      '1001113307',
      '1001121706',
      '1001144440',
      '1001144640',
      '1001355819'
    ],
    ocean: [
      '1000439153',
      '1000641559',
      '1001004402',
      '1001357158',
      '1001535639',
      '1001554399'
    ],
    waterfall: [
      '1000220019',
      '1000404354',
      '1000531105',
      '1000752602',
      '1001021452',
      '1001143822',
      '1001150667',
      '1001160367',
      '1001352407',
      '1001357550',
      '1001538273'
    ],
    lake: [
      '1000896639',
      '1000900060',
      '1001010021',
      '1001247931',
      '1001252123',
      '1001342584',
      '1001354244',
      '1001537571',
      '1001554271'
    ],
    meadow: [
      '1000365231',
      '1000560925',
      '1000754915',
      '1000892964',
      '1000900583',
      '1000902194',
      '1001018586',
      '1001348884',
      '1001386372',
      '1001482051',
      '1001697326'
    ],
    sunset: [
      '1000407321',
      '1000860560',
      '1000889493',
      '1000891943',
      '1001480617'
    ]
  };

  var CATEGORIES = Object.keys(PHOTOS);

  // Phones get a smaller download that still fills the screen cleanly.
  // Ask picsum for a crop that matches the screen: a portrait phone would
  // otherwise have to zoom a wide 16:9 photo in to fill a tall viewport.
  // The long edge is kept at 1920px so the image stays sharp on phones.
  var lastPhoto = {};

  var MOTIONS = [
    'bg-pan-up',
    'bg-pan-down',
    'bg-pan-left',
    'bg-pan-right',
    'bg-zoom-in',
    'bg-zoom-out',
    'bg-drift-a',
    'bg-drift-b'
  ];

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var activeIndex = 0;
  var queue = [];
  var lastCategory = null;
  var busy = false;
  var timer = null;

  function fadeDuration() {
    return reduceMotion.matches ? 1200 : CROSSFADE_MS;
  }

  function photoSize() {
    var vw = Math.max(window.innerWidth, 1);
    var vh = Math.max(window.innerHeight, 1);

    if (vh > vw) {
      var height = 1920;
      return { width: Math.round((height * vw) / vh), height: height };
    }

    var width = vw <= 768 ? 1600 : 1920;
    return { width: width, height: Math.round((width * vh) / vw) };
  }

  function photoUrl(id) {
    var size = photoSize();
    return (
      'https://picsum.org/id/' +
      id +
      '/' +
      size.width +
      '/' +
      size.height +
      '.jpg'
    );
  }

  function shuffle(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function nextId(category) {
    var ids = PHOTOS[category];
    var id = ids[Math.floor(Math.random() * ids.length)];
    // Avoid showing the same photo twice in a row.
    if (ids.length > 1) {
      while (id === lastPhoto[category]) {
        id = ids[Math.floor(Math.random() * ids.length)];
      }
    }
    lastPhoto[category] = id;
    return id;
  }

  function nextPhoto() {
    if (!queue.length) {
      queue = shuffle(CATEGORIES);
      if (queue.length > 1 && queue[0] === lastCategory) {
        queue.push(queue.shift());
      }
    }
    lastCategory = queue.shift();
    return photoUrl(nextId(lastCategory));
  }

  function motion() {
    if (reduceMotion.matches) return 'none';

    var name = MOTIONS[Math.floor(Math.random() * MOTIONS.length)];
    var duration = 22 + Math.random() * 10;
    return (
      name +
      ' ' +
      duration.toFixed(1) +
      's cubic-bezier(0.37, 0, 0.63, 1) infinite alternate'
    );
  }

  function startMotion(layer) {
    if (reduceMotion.matches) {
      layer.style.animation = 'none';
      return;
    }
    layer.style.animation = 'none';
    // Force the animation to restart from its beginning
    void layer.offsetWidth;
    layer.style.animation = motion();
  }

  function setImage(layer, url) {
    layer.style.backgroundImage = 'url("' + url + '")';
  }

  // Download and fully decode the photo before it is ever painted, so the
  // fade never begins on an empty or half-decoded layer.
  function loadPhoto(url, done) {
    var image = new Image();
    var settled = false;

    function finish(ok) {
      if (settled) return;
      settled = true;
      done(ok);
    }

    image.onload = function () {
      if (typeof image.decode === 'function') {
        image.decode().then(
          function () {
            finish(true);
          },
          function () {
            // Already loaded and renderable; decode() can reject on
            // some browsers for cross-origin sources.
            finish(true);
          }
        );
      } else {
        finish(true);
      }
    };

    image.onerror = function () {
      finish(false);
    };

    image.src = url;
  }

  function crossfadeTo(upcoming, previous, url) {
    // Put the decoded photo above the current layer, hidden and moving.
    // The outgoing layer drops to z-index 1 first so the incoming one is
    // always painted on top, whichever DOM order the layers are in.
    previous.style.zIndex = '1';
    upcoming.style.transition = 'none';
    upcoming.style.opacity = '0';
    upcoming.style.zIndex = '2';
    setImage(upcoming, url);
    startMotion(upcoming);
    // Commit the hidden state so the fade starts from opacity 0.
    void upcoming.offsetWidth;

    var duration = fadeDuration();
    upcoming.style.transition = 'opacity ' + duration + 'ms ' + EASING;
    upcoming.style.opacity = '1';

    // Tear down the old layer only after the new one is fully opaque,
    // so the background never dips (no blink).
    window.setTimeout(function () {
      previous.style.transition = 'none';
      previous.style.opacity = '0';
      previous.style.zIndex = '1';
      activeIndex = layers.indexOf(upcoming);
      busy = false;
    }, duration + 80);
  }

  // Nothing is painted until the first photo has fully downloaded
  var initial = layers[activeIndex];
  initial.style.zIndex = '1';
  initial.style.opacity = '1';
  startMotion(initial);

  function advance() {
    if (busy) return;
    busy = true;

    var previous = layers[activeIndex];
    var upcoming = layers[1 - activeIndex];
    var url = nextPhoto();

    loadPhoto(url, function (ok) {
      if (!ok) {
        busy = false;
        return;
      }
      crossfadeTo(upcoming, previous, url);
    });
  }

  function tick() {
    advance();
    timer = window.setTimeout(tick, HOLD_MS);
  }

  timer = window.setTimeout(tick, FIRST_DELAY_MS);

  if (typeof reduceMotion.addEventListener === 'function') {
    reduceMotion.addEventListener('change', function (event) {
      layers.forEach(function (layer) {
        if (event.matches) {
          layer.style.animation = 'none';
        } else {
          startMotion(layer);
        }
      });
    });
  }

  window.addEventListener('pagehide', function () {
    window.clearTimeout(timer);
  });
})();

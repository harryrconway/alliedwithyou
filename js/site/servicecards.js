/* Front page service cards: on touch screens (no hover), the first tap opens a card's
   examples and Refer now link; tapping the open card again goes to the service page. */
(function () {
  'use strict';

  if (!window.matchMedia || !window.matchMedia('(hover: none)').matches) return;

  var cards = document.querySelectorAll('.home-services > li');

  Array.prototype.forEach.call(cards, function (card) {
    var link = card.querySelector(':scope > a');
    if (!link) return;

    link.addEventListener('click', function (event) {
      if (card.classList.contains('is-open')) return;
      event.preventDefault();
      Array.prototype.forEach.call(cards, function (other) {
        other.classList.remove('is-open');
        var otherLink = other.querySelector(':scope > a');
        if (otherLink) otherLink.setAttribute('aria-expanded', 'false');
      });
      card.classList.add('is-open');
      link.setAttribute('aria-expanded', 'true');
    });
  });
})();

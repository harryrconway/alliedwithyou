/* Front page cards on touch screens (no hover). Service cards: the first tap opens a card's
   examples and Refer now link; tapping the open card again goes to the service page.
   Who we see cards: a tap shows or hides the explanation. */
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

  /* Who we see: tapping an NDIS or Support at Home photo shows or hides its explanation */
  var funding = document.querySelectorAll('.funding-card');

  Array.prototype.forEach.call(funding, function (card) {
    card.addEventListener('click', function () {
      var opening = !card.classList.contains('is-open');
      Array.prototype.forEach.call(funding, function (other) { other.classList.remove('is-open'); });
      if (opening) card.classList.add('is-open');
      else card.blur();
    });
  });
})();

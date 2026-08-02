/**
 * Photo lightbox. Every `.polaroid` button on the page joins one roll, so the
 * arrows walk from the last India photo straight into the camping ones.
 */
(function () {
  "use strict";

  var cards = Array.prototype.slice.call(document.querySelectorAll(".polaroid"));
  if (!cards.length) return;

  var box = document.getElementById("lightbox");
  var img = document.getElementById("lb-img");
  var caption = document.getElementById("lb-caption");
  var prevBtn = box.querySelector(".lb-prev");
  var nextBtn = box.querySelector(".lb-next");
  var closeBtn = box.querySelector(".lb-close");

  var index = 0;
  var opener = null;

  function show(i) {
    index = (i + cards.length) % cards.length;
    var card = cards[index];
    img.src = card.dataset.full;
    img.alt = card.querySelector("img").alt;
    caption.textContent = card.dataset.caption;
  }

  function open(i) {
    opener = cards[i];
    show(i);
    box.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function close() {
    box.hidden = true;
    document.body.style.overflow = "";
    img.src = "";
    if (opener) opener.focus();
    opener = null;
  }

  cards.forEach(function (card, i) {
    card.addEventListener("click", function () {
      open(i);
    });
  });

  prevBtn.addEventListener("click", function () {
    show(index - 1);
  });
  nextBtn.addEventListener("click", function () {
    show(index + 1);
  });
  closeBtn.addEventListener("click", close);

  // Clicking the backdrop closes; clicking the photo or a button does not.
  box.addEventListener("click", function (event) {
    if (event.target === box || event.target === box.querySelector(".lb-figure")) close();
  });

  document.addEventListener("keydown", function (event) {
    if (box.hidden) return;
    if (event.key === "Escape") close();
    else if (event.key === "ArrowLeft") show(index - 1);
    else if (event.key === "ArrowRight") show(index + 1);
    else if (event.key === "Tab") {
      // Keep focus inside the dialog while it is open.
      var focusable = [closeBtn, prevBtn, nextBtn];
      var at = focusable.indexOf(document.activeElement);
      var next = event.shiftKey ? at - 1 : at + 1;
      if (at === -1 || next < 0 || next >= focusable.length) {
        event.preventDefault();
        focusable[event.shiftKey ? focusable.length - 1 : 0].focus();
      }
    }
  });
})();

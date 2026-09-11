/* Responsive overflow navigation, adapted from Luke Jackson's Greedy Navigation. */
(function () {
  "use strict";

  var $nav = $("#site-nav");
  var $btn = $nav.children("button");
  var $vlinks = $nav.children(".visible-links");
  var $hlinks = $nav.children(".hidden-links");
  if (!$nav.length) return;

  function setOpen(open, restoreFocus) {
    open = open && $hlinks.children().length > 0;
    $hlinks.toggleClass("hidden", !open);
    $btn.toggleClass("close", open)
      .attr("aria-expanded", String(open))
      .attr("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    if (restoreFocus) $btn.trigger("focus");
  }

  function updateNav() {
    var focused = document.activeElement;
    var hadFocus = $nav[0].contains(focused);
    var wasOpen = $btn.attr("aria-expanded") === "true";

    // Measure the complete list on each resize. Each iteration moves one item,
    // so a hidden or temporarily zero-width nav cannot recurse indefinitely.
    $vlinks.append($hlinks.children());
    $btn.addClass("hidden");
    var available = $nav.width();
    if ($vlinks.width() > available) {
      $btn.removeClass("hidden");
      available -= $btn.outerWidth() + 30;
      while ($vlinks.width() > available && $vlinks.children().length > 1) {
        $vlinks.children().last().prependTo($hlinks);
      }
    }

    var count = $hlinks.children().length;
    $btn.toggleClass("hidden", count === 0).attr("count", count);
    setOpen(wasOpen && count > 0);
    if (hadFocus) {
      if ($(focused).is(":visible")) focused.focus();
      else if (count) $btn.trigger("focus");
      else $vlinks.find("a:visible").first().trigger("focus");
    }
  }

  var resizeFrame;
  $(window).on("resize", function () {
    window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(updateNav);
  });
  $btn.on("click", function () {
    setOpen($btn.attr("aria-expanded") !== "true");
  });
  $nav.on("click", "a", function () { setOpen(false); });
  $(document).on("click", function (event) {
    if (!$nav[0].contains(event.target)) setOpen(false);
  });
  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && $btn.attr("aria-expanded") === "true") {
      event.preventDefault();
      setOpen(false, true);
    }
  });
  $nav.on("focusout", function () {
    window.setTimeout(function () {
      if (!$nav[0].contains(document.activeElement)) setOpen(false);
    }, 0);
  });
  if (document.fonts) document.fonts.ready.then(updateNav);
  updateNav();
}());

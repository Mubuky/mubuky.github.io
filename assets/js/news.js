(function () {
  "use strict";

  const list = document.getElementById("news-list");
  const toggle = document.querySelector("[data-news-toggle]");

  if (!list || !toggle) return;

  const label = toggle.querySelector(".news-toggle__label");

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    list.classList.toggle("is-expanded", !expanded);
    label.textContent = expanded ? "Show more news" : "Show less news";
  });
}());

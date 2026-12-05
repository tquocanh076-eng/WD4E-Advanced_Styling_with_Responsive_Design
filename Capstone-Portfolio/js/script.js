/* ==========================================================================
   EXTRA #1: Interactive Accessible Category Filter for Gallery Page
   ========================================================================== */
document.addEventListener("DOMContentLoaded", function () {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".gallery-card");
  const statusText = document.getElementById("filter-status");

  if (filterButtons.length === 0) return;

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedFilter = button.getAttribute("data-filter");

      filterButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", "false");
      });
      button.setAttribute("aria-pressed", "true");

      let visibleCount = 0;
      cards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        if (selectedFilter === "all" || category === selectedFilter) {
          card.classList.remove("hidden");
          visibleCount++;
        } else {
          card.classList.add("hidden");
        }
      });

      if (statusText) {
        statusText.textContent = "Showing " + visibleCount + " Dragon-type Pokémon.";
      }
    });
  });
});

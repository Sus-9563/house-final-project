// properties background overlay
$(document).ready(function () {
  // Update slider value display
  $("#budget-slider").on("input", function () {
    const val = $(this).val();
    $("#budget-max").text(`$${parseInt(val).toLocaleString()}`);
  });

  // Form submission handler
  $("#property-search-form").on("submit", function (e) {
    e.preventDefault(); // prevent actual form submission

    const listing = $("#listing-type").val();
    const price = $("#price-range").val();
    const location = $("#location-input").val();
    const budget = $("#budget-slider").val();
    const type = $("#property-type").val();
    const rooms = $("#rooms").val();

    // Example: log search values
    console.log({ listing, price, location, budget, type, rooms });

    alert(
      `Searching for ${type} (${rooms}) at ${location}, ${listing}, Budget: $${budget}`
    );
  });
});

// properties 2nd section right part
// <!-- JavaScript for sliders -->
  document.addEventListener("DOMContentLoaded", function () {
    const sqftMin = document.getElementById("sqftMin");
    const sqftMax = document.getElementById("sqftMax");
    const sqftMinVal = document.getElementById("sqftMinVal");
    const sqftMaxVal = document.getElementById("sqftMaxVal");

    const priceMin = document.getElementById("priceMin");
    const priceMax = document.getElementById("priceMax");
    const priceMinVal = document.getElementById("priceMinVal");
    const priceMaxVal = document.getElementById("priceMaxVal");

    function formatNumber(n) {
      return n.toLocaleString();
    }

    function updateSqftValues() {
      sqftMinVal.textContent = `${sqftMin.value} sqft`;
      sqftMaxVal.textContent = `${sqftMax.value} sqft`;
    }

    function updatePriceValues() {
      priceMinVal.textContent = `$ ${formatNumber(priceMin.value)}`;
      priceMaxVal.textContent = `$ ${formatNumber(priceMax.value)}`;
    }

    // Add event listeners
    sqftMin.addEventListener("input", updateSqftValues);
    sqftMax.addEventListener("input", updateSqftValues);
    priceMin.addEventListener("input", updatePriceValues);
    priceMax.addEventListener("input", updatePriceValues);

    // Initialize default values
    updateSqftValues();
    updatePriceValues();
  });
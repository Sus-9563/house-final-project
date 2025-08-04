 let swiper = new Swiper(".mySwiper", {
      slidesPerView: 1,
      spaceBetween: 30,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },

      breakpoints: {
        640: {
          slidesPerView: 2,
        //   spaceBetween: 20,
        },
        768: {
          slidesPerView: 3,
        //   spaceBetween: 40,
        },
        1024: {
          slidesPerView: 4,
        //   spaceBetween: 50,
        },
      },

    });















    
    // home banner overlay
    $(document).ready(function () {
    // Update slider value display
    $('#budget-slider').on('input', function () {
      const val = $(this).val();
      $('#budget-max').text(`$${parseInt(val).toLocaleString()}`);
    });

    // Form submission handler
    $('#property-search-form').on('submit', function (e) {
      e.preventDefault(); // prevent actual form submission

      const listing = $('#listing-type').val();
      const price = $('#price-range').val();
      const location = $('#location-input').val();
      const budget = $('#budget-slider').val();
      const type = $('#property-type').val();
      const rooms = $('#rooms').val();

      // Example: log search values
      console.log({ listing, price, location, budget, type, rooms });

      alert(`Searching for ${type} (${rooms}) at ${location}, ${listing}, Budget: $${budget}`);
    });
  });


// portfolio single Slider

$(".portfolio-single-slider").slick({
  dots: false,
  infinite: true,
  autoplay: true,
  arrows: true,
  slidesToShow: 1,
  slidesToScroll: 1,
  rtl: true,
  prevArrow: $(".slick-right"),
//   nextArrow: $(".slick-right"),
});


// portfolio Slick Slider

$(".portfolio-slider").slick({
  dots: true,
  infinite: true,
  autoplay: true,
  arrows: true,
  slidesToShow: 4,
  slidesToScroll: 1,
  prevArrow: "<img class='prev slick-prev' src='assets/images/left.png'>",
  nextArrow: "<img class='next slick-next' src='assets/images/right.png'>",
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        dots: true,
        arrows: false,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
      },
    },
  ],
});


// web slider

$('.web-slider').slick({
  dots: true,
  arrows: false,
  autoplay: true,
  slidesToShow: 2,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1
      }
    }
  ]
});
// end

// testimonial slider
$('.testimonial-slider').slick({
  centerMode: true,
  dots: false,
  arrows: false,
  infinite: true,
  centerPadding: '70px',
  autoplay: true,
  autoplaySpeed: 1000,
  speed: 7000,
  slidesToShow: 3,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        arrows: false,
        dots: false,
        autoplay: true,
        centerMode: true,
        slidesToShow: 2
      }
    },
    {
      breakpoint: 600,
      settings: {
        arrows: false,
        dots: false,
        autoplay: true,
        centerMode: true,
        centerPadding: '10px',
        slidesToShow: 1
      }
    },
    {
      breakpoint: 400,
      settings: {
        arrows: false,
        centerMode: true,
        dots: false,
        autoplay: true,
        centerPadding: '10px',
        slidesToShow: 1
      }
    }
  ]
});

// customers slider RTL
$('.testimonial-slider-rtl').slick({
  centerMode: true,
  infinite: true,
  dots: false,
  arrows: false,
  centerPadding: '70px',
  autoplay: true,
  autoplaySpeed: 1000,
  speed: 7000,
  slidesToShow: 3,
  rtl: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        arrows: false,
        dots: false,
        autoplay: true,
        centerMode: true,
        slidesToShow: 2
      }
    },
    {
      breakpoint: 600,
      settings: {
        arrows: false,
        dots: false,
        autoplay: true,
        centerMode: true,
        centerPadding: '10px',
        slidesToShow: 1
      }
    },
    {
      breakpoint: 400,
      settings: {
        arrows: false,
        centerMode: true,
        dots: false,
        autoplay: true,
        centerPadding: '10px',
        slidesToShow: 1
      }
    }
  ]
});



// Get Quote Form validation

(function () {
  'use strict';
  var forms = document.querySelectorAll('.needs-validation');
  // Loop over them and prevent submission
  Array.prototype.slice.call(forms).forEach(function (form) {
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');
    }, false);
  });
})();


$(document).ready(function () {
  $('.navdesktop').hover(
    function () {
      $(this).addClass('show');
      $(this).find('.dropdown-navdesktop').first().addClass('show');
    },
    function () {
      $(this).removeClass('show');
      $(this).find('.dropdown-navdesktop').first().removeClass('show');
    }
  );
});

// Sticky header

window.addEventListener("scroll", function () {
  var header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 0);
})

// end Sticky header

// sec five tab sec
const tabs = document.querySelectorAll('.sec-five-tabs-inner');
const infos = document.querySelectorAll('.sec-five-info');
const mainImage = document.getElementById('main-image');
const iconImage = document.getElementById('icon-image');
const iconHeading = document.getElementById('icon-heading');
function activateTab(index = 0) {
  tabs.forEach(tab => {
    const tabIndex = tab.getAttribute('data-index');
    if (tabIndex === index.toString()) {
      tab.classList.add('active');
      mainImage.src = tab.getAttribute('data-img');
      iconImage.src = tab.getAttribute('data-icon');
      iconHeading.textContent = tab.getAttribute('data-heading');
      infos.forEach(info => {
        if (info.getAttribute('data-index') === index.toString()) {
          info.style.display = 'block';
        } else {
          info.style.display = 'none';
        }
      });
    } else {
      tab.classList.remove('active');
    }
  });
}
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const index = tab.getAttribute('data-index');
    activateTab(index);
  });
});
window.addEventListener('DOMContentLoaded', () => {
  activateTab(0);
});
// end



// Animate elements on scroll
function animateOnScroll() {
  const fadeEls = document.querySelectorAll('.fade-slide-up');
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.85) {
      el.classList.add('visible');
    }
  });

  const timelineIcons = document.querySelectorAll('.timeline-icon');
  timelineIcons.forEach(icon => {
    const rect = icon.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.85) {
      icon.classList.add('visible');
    }
  });
}

$(document).ready(function () {
  $('.testimonial-slider').slick({
    dots: true,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 5000,
    adaptiveHeight: true,
  });

  // Trigger animation on page load + scroll
  animateOnScroll();
  window.addEventListener('scroll', animateOnScroll);
});

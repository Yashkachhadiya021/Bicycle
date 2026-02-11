// Split text animation
document.addEventListener("DOMContentLoaded", () => {
    const split = document.querySelector(".split-text");
    const text = split.innerHTML;
    split.innerHTML = "";

    text.split("").forEach((char, i) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.style.opacity = "0";
        span.style.display = "inline-block";
        span.style.transform = "translateY(40px)";
        span.style.transition = `all 0.6s ease ${i * 0.03}s`;
        split.appendChild(span);

        setTimeout(() => {
            span.style.opacity = "1";
            span.style.transform = "translateY(0)";
        }, 100);
    });
});


// Parallax Bike Movement
window.addEventListener("scroll", () => {
    const bike = document.querySelector(".hero-bike img");
    let offset = window.scrollY * 0.2;
    bike.style.transform = `translateY(${offset}px)`;
});


// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('newsletter-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = form.email.value.trim();
    if(email) {
      alert(`Thanks for subscribing with ${email}!`);
      form.reset();
    }
  });
});

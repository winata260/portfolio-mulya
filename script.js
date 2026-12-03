// Navigasi mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Tutup menu setelah salah satu tautan dipilih
document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Tahun footer otomatis mengikuti tahun sekarang
document.getElementById("year").textContent = new Date().getFullYear();


// Animasi elemen saat masuk dan keluar dari area layar ketika halaman digulir.
// Jika browser tidak mendukung IntersectionObserver, elemen tetap ditampilkan.
const revealSelectors = [
  ".hero-copy",
  ".hero-visual",
  ".strip-inner",
  "#tentang .two-column > *",
  ".section-heading",
  ".skill-card",
  ".project-card",
  ".certificate-card",
  ".timeline-item",
  ".experience-item",
  ".contact-box > *"
];

const revealElements = document.querySelectorAll(revealSelectors.join(", "));

revealElements.forEach((element, index) => {
  element.classList.add("reveal");

  // Beri jeda tipis pada kartu agar tidak muncul bersamaan secara kaku.
  if (element.classList.contains("skill-card") || element.classList.contains("project-card") || element.classList.contains("certificate-card")) {
    element.classList.add(`reveal-delay-${(index % 3) + 1}`);
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      } else {
        entry.target.classList.remove("is-visible");
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const certificateLightbox = document.getElementById("certificateLightbox");

if (certificateLightbox) {
  const certificateLightboxImage = certificateLightbox.querySelector(".certificate-lightbox-image");
  const certificateLightboxCaption = certificateLightbox.querySelector(".certificate-lightbox-caption");
  const certificateLightboxClose = certificateLightbox.querySelector(".certificate-lightbox-close");

  document.querySelectorAll(".certificate-zoom").forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      const title = button.closest(".certificate-card").querySelector("h3");

      certificateLightboxImage.src = image.currentSrc || image.src;
      certificateLightboxImage.alt = image.alt;
      certificateLightboxCaption.textContent = title.textContent;
      certificateLightbox.showModal();
    });
  });

  certificateLightboxClose.addEventListener("click", () => certificateLightbox.close());
  certificateLightbox.addEventListener("click", (event) => {
    if (event.target === certificateLightbox) certificateLightbox.close();
  });
  certificateLightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && certificateLightbox.open) {
      event.preventDefault();
      certificateLightbox.close();
    }
  });
  certificateLightbox.addEventListener("close", () => certificateLightboxImage.removeAttribute("src"));
}

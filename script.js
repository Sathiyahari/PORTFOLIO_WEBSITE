const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const topBtn = document.getElementById("topBtn");
const contactForm = document.getElementById("contactForm");
const quickWhatsapp = document.getElementById("quickWhatsapp");
const formNote = document.getElementById("formNote");

// IMPORTANT: Replace this demo number with the real WhatsApp number.
// Format: country code + number, without +, spaces, or symbols. Example India: 919876543210
const WHATSAPP_NUMBER = "919876543210";

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 450 ? "block" : "none";

  let current = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 140) current = section.id;
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === `#${current}`);
  });
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

function buildWhatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

quickWhatsapp.href = buildWhatsappUrl("Hi Sathiya Hari, I visited your portfolio website and want to connect with you.");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const purpose = document.getElementById("purpose").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !purpose || !message) {
    formNote.textContent = "Please fill all fields before sending.";
    return;
  }

  const whatsappMessage = `Hello Sathiya Hari,%0A%0AI visited your portfolio website.%0A%0AName: ${name}%0AEmail: ${email}%0APurpose: ${purpose}%0A%0AMessage:%0A${message}`;

  formNote.textContent = "Opening WhatsApp with your message...";
  window.open(buildWhatsappUrl(whatsappMessage), "_blank", "noopener,noreferrer");
  contactForm.reset();
});

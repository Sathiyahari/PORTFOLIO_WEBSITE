const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const topBtn = document.getElementById("topBtn");
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const quickWhatsapp = document.getElementById("quickWhatsapp");

/*
  IMPORTANT:
  Put the real WhatsApp number here.
  Format: country code + number only.
  Example India: 916382311392

  If you keep this demo number, WhatsApp will still open,
  but the user must choose the contact manually.
*/
const WHATSAPP_NUMBER = "+916382311392";

function getWhatsappUrl(message) {
  const encodedMessage = encodeURIComponent(message);
  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "");

  // If demo/empty number is not changed, open WhatsApp share screen.
  if (!cleanNumber || cleanNumber === "+916382311392") {
    return `https://wa.me/?text=${encodedMessage}`;
  }

  // If real number is added, open direct chat with that number.
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

if (menuBtn && navLinks) {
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
}

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  if (topBtn) topBtn.style.display = window.scrollY > 450 ? "block" : "none";

  let current = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 140) current = section.id;
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === `#${current}`);
  });
});

if (topBtn) {
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

if (quickWhatsapp) {
  quickWhatsapp.addEventListener("click", (event) => {
    event.preventDefault();
    const quickMessage = "Hi Sathiya Hari, I visited your portfolio website and want to connect with you.";
    window.location.href = getWhatsappUrl(quickMessage);
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const purpose = document.getElementById("purpose").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !purpose || !message) {
      if (formNote) formNote.textContent = "Please fill all fields before sending.";
      return;
    }

    const whatsappMessage = `Hello Sathiya Hari,

I visited your portfolio website.

Name: ${name}
Email: ${email}
Purpose: ${purpose}

Message:
${message}`;

    if (formNote) formNote.textContent = "Opening WhatsApp...";

    // More reliable than popup window. Works from local file and hosted website.
    window.location.href = getWhatsappUrl(whatsappMessage);
  });
}

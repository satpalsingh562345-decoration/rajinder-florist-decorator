// BUSINESS SETTINGS
// Add the business WhatsApp number below using country code 91, without + or spaces.
// Example format: 919876543210
const BUSINESS_WHATSAPP = "91XXXXXXXXXX";

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.getElementById("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  if (BUSINESS_WHATSAPP.includes("X")) {
    alert("Please add the business WhatsApp number in script.js before enabling enquiries.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello Rajinder Florist and Decorator,",
    "",
    "I would like to enquire about decoration services.",
    "Name: " + data.get("name"),
    "Phone: " + data.get("phone"),
    "Service: " + data.get("service"),
    "Event details: " + (data.get("message") || "Please contact me.")
  ].join("\n");
  window.open("https://wa.me/" + BUSINESS_WHATSAPP + "?text=" + encodeURIComponent(message), "_blank", "noopener");
});

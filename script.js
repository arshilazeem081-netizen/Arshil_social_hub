/*
  EDIT YOUR WEBSITE HERE:
  1) Change name, bio and email below.
  2) Add your real profile links in the socials list.
  3) For a platform you don't use, set url: "" and it will stay hidden.
  4) Put your photo in the images folder and set profileImage / coverImage.
*/

const siteSettings = {
  name: "Arshil Azeem",
  shortName: "ARSHIL",
  description: "A little corner of the internet where you can find me, follow along and stay connected.",
  about: "Welcome to my social hub. This is the easiest way to find all my official profiles and keep up with what I'm sharing online.",
  email: "hello@example.com",
  profileImage: "", // Example: "images/my-photo.jpg"
  coverImage: "",   // Example: "images/cover.jpg"
};

const socials = [
  { name: "Instagram", handle: "@arshil_azeem_10", url: "https://www.instagram.com/arshil_azeem_10/", icon: "ig" },
  { name: "Snapchat", handle: "arsxil_axem", url: "https://www.snapchat.com/add/arsxil_axem", icon: "sc" },
  { name: "YouTube", handle: "Your channel name", url: "", icon: "▶" },
  { name: "X / Twitter", handle: "@yourusername", url: "", icon: "𝕏" },
  { name: "Facebook", handle: "Your profile name", url: "", icon: "f" },
  { name: "WhatsApp", handle: "Message me", url: "", icon: "w" },
  { name: "Telegram", handle: "@yourusername", url: "", icon: "➤" },
  { name: "LinkedIn", handle: "Your professional profile", url: "", icon: "in" },
  { name: "GitHub", handle: "Your coding profile", url: "", icon: "⌘" },
  { name: "Pinterest", handle: "Your profile name", url: "", icon: "p" },
];

document.title = `${siteSettings.shortName} — SOCIAL HUB`;
document.getElementById("brand-name").textContent = siteSettings.shortName;
document.getElementById("hero-description").textContent = siteSettings.description;
document.getElementById("about-name").textContent = siteSettings.name;
document.getElementById("about-text").textContent = siteSettings.about;
document.getElementById("signature").textContent = siteSettings.name;
document.getElementById("hero-caption").textContent = siteSettings.name.toUpperCase();
document.getElementById("email-link").href = `mailto:${siteSettings.email}`;
document.getElementById("year").textContent = new Date().getFullYear();

if (siteSettings.profileImage) {
  document.getElementById("hero-image").style.backgroundImage = `url("${siteSettings.profileImage}")`;
  document.getElementById("hero-image").querySelector(".image-placeholder")?.remove();
}
if (siteSettings.coverImage) {
  document.querySelector(".hero").style.backgroundImage =
    `linear-gradient(rgba(238,233,223,.72), rgba(238,233,223,.72)), url("${siteSettings.coverImage}")`;
}

const grid = document.getElementById("social-grid");
socials.filter(item => item.url && item.url.trim() !== "").forEach(item => {
  const card = document.createElement("a");
  card.className = "social-card";
  card.href = item.url;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.setAttribute("aria-label", `Open ${item.name} profile`);
  card.innerHTML = `
    <div class="card-top">
      <span class="social-icon">${item.icon}</span>
      <span class="card-arrow">↗</span>
    </div>
    <div>
      <h3>${item.name}</h3>
      <p>${item.handle}</p>
    </div>`;
  grid.appendChild(card);
});

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

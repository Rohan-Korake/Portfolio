const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/rohan-korake/",
    icon: "fa-brands fa-linkedin",
  },
  {
    name: "GitHub",
    url: "https://github.com/Rohan-Korake",
    icon: "fa-brands fa-github",
  },
  {
    name: "Email",
    url: "mailto:rohannkorake@gmail.com",
    icon: "fa-solid fa-envelope",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/rohankorake/",
    icon: "fa-solid fa-code",
  },
  {
    name: "Twitter",
    url: "https://x.com/RohanKorake",
    icon: "fa-brands fa-x-twitter",
  },
  {
    name: "Codolio",
    url: "https://codolio.com/profile/rohankorake",
    icon: "fa-solid fa-id-card",
  },
];

export function renderSocialLinks() {
  const socialLinksContainer = document.getElementById("socialLinks");

  if (!socialLinksContainer) {
    return;
  }

  socialLinksContainer.innerHTML = "";

  const fragment = document.createDocumentFragment();

  socialLinks.forEach(({ name, url, icon }) => {
    const link = document.createElement("a");
    link.href = url;
    if (!url.startsWith("mailto:")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    link.setAttribute("aria-label", name);
    link.setAttribute("title", name);

    const item = document.createElement("div");
    item.className = "socail-link-item";

    const iconEl = document.createElement("i");
    iconEl.className = icon;
    iconEl.setAttribute("aria-hidden", "true");

    item.append(iconEl);
    link.append(item);
    fragment.append(link);
  });

  socialLinksContainer.append(fragment);
}

// Renders the content from data.js into the page. You shouldn't need to edit
// this file to update content; change js/data.js instead.
import { hero, projects, skills, experience, about, education, contact } from "./data.js";
import { playPath } from "./about.js";

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const $ = (sel) => document.querySelector(sel);

// "[Name]" in data.js becomes a highlighted name.
const highlight = (s) => esc(s).replace(/\[(.+?)\]/g, '<span class="hl">$1</span>');

const tagList = (tags = [], label = "Tech used") =>
  tags.length
    ? `<ul class="tags" aria-label="${esc(label)}">${tags.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>`
    : "";

const badge = (status) => {
  const shipped = /shipped|built|live|done/i.test(status);
  return `<span class="badge${shipped ? " badge--shipped" : ""}"><span class="badge__dot" aria-hidden="true"></span>${esc(status)}</span>`;
};

// "Change Guardian" -> "at-change-guardian", so skills can link to the work they were used in.
const idFor = (name) => `at-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

const external = (href) => /^https?:/.test(href);
const newTab = (href) => (external(href) ? ' target="_blank" rel="noopener noreferrer"' : "");
const newTabHint = (href) => (external(href) ? '<span class="visually-hidden"> (opens in a new tab)</span>' : "");

// 1. Hero ---------------------------------------------------------------------
document.querySelectorAll("[data-hero]").forEach((el) => {
  el.textContent = hero[el.dataset.hero] ?? "";
});
$("#hero-intro").innerHTML = highlight(hero.intro);
document.querySelectorAll('[data-link="resume"]').forEach((a) => (a.href = contact.resume));

const photo = $("#hero-photo");
if (hero.photo) {
  photo.src = hero.photo;
  photo.alt = hero.photoAlt ?? "";
} else {
  photo.closest("figure").remove();
}

// 2. Projects -----------------------------------------------------------------
// A project with a repo links from its title, and CSS stretches that link over the whole card.
const projectTitle = (p) =>
  p.repo
    ? `<a class="card__link" href="${esc(p.repo)}"${newTab(p.repo)}>${esc(p.title)}<span class="card__arrow" aria-hidden="true"> &nearr;</span><span class="visually-hidden"> on GitHub</span>${newTabHint(p.repo)}</a>`
    : esc(p.title);
const demoLink = (p) =>
  p.demo
    ? `<p class="card__links"><a href="${esc(p.demo)}"${newTab(p.demo)}>Live demo &nearr;<span class="visually-hidden"> of ${esc(p.title)}</span>${newTabHint(p.demo)}</a></p>`
    : "";

$("#project-list").innerHTML = projects
  .map(
    (p) => `
      <li class="card" id="${idFor(p.title)}">
        <div class="card__top">
          <h3 class="card__title">${projectTitle(p)}</h3>
          ${badge(p.status)}
        </div>
        <p class="card__summary">${esc(p.summary)}</p>
        ${tagList(p.tags)}
        ${demoLink(p)}
      </li>`
  )
  .join("");

// 3. Skills: ones with `used` are buttons that show where they were used ---------
const places = new Set([...projects.map((p) => p.title), ...experience.map((e) => e.short).filter(Boolean)]);
const skillItem = (s, id) =>
  s.used
    ? `<li><button class="skill" type="button" aria-expanded="false" aria-controls="${id}">${esc(s.name)}</button></li>`
    : `<li>${esc(s.name ?? s)}</li>`;

$("#skill-list").innerHTML = skills
  .map(
    (g, i) => `
      <div class="skill-group">
        <h3 class="skill-group__title">${esc(g.group)}</h3>
        <div>
          <ul class="skill-group__list">${g.items.map((s) => skillItem(s, `used-${i}`)).join("")}</ul>
          <div class="used" id="used-${i}" aria-live="polite" hidden></div>
        </div>
      </div>`
  )
  .join("");

const allSkills = skills.flatMap((g) => g.items);
const skillButtons = [...document.querySelectorAll(".skill")];
skillButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    // One answer at a time; clicking the open skill again closes it.
    skillButtons.forEach((b) => b.setAttribute("aria-expanded", "false"));
    document.querySelectorAll(".used").forEach((u) => (u.hidden = true));
    if (open) return;
    const skill = allSkills.find((s) => s.name === btn.textContent);
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    const links = skill.used.map((u) => (places.has(u) ? `<a href="#${idFor(u)}">${esc(u)}</a>` : `<span>${esc(u)}</span>`));
    panel.innerHTML = `
      <p class="used__places"><span class="used__label">${esc(skill.name)}, used in</span> ${links.join("")}</p>
      ${skill.how ? `<p class="used__how">${esc(skill.how)}</p>` : ""}`;
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
  })
);

// 4. Experience ---------------------------------------------------------------
$("#experience-list").innerHTML = experience
  .map(
    (e) => `
      <li class="xp__row"${e.short ? ` id="${idFor(e.short)}"` : ""}>
        <p class="xp__date">${esc(e.date)}</p>
        <div class="xp__body">
          <h3 class="xp__title">${esc(e.role)}</h3>
          <p class="xp__org">${esc(e.org)}</p>
          <p class="xp__summary">${esc(e.summary)}</p>
          ${e.note ? `<p class="note xp__note">${esc(e.note)}</p>` : ""}
          ${
            e.image
              ? `<figure class="xp__media">
                  <img src="${esc(e.image)}" alt="${esc(e.imageAlt ?? "")}" width="717" height="478" loading="lazy" decoding="async">
                  ${e.caption ? `<figcaption>${esc(e.caption)}</figcaption>` : ""}
                </figure>`
              : ""
          }
        </div>
      </li>`
  )
  .join("");

// 5. About: playable path + sticker pile (behavior lives in js/about.js) --------
$("#about-title").textContent = about.heading;
$("#about-lead").textContent = about.lead;

$("#about-path").innerHTML = `
  <div class="quest__track">
    <svg class="quest__art" fill="none" aria-hidden="true">
      <path class="quest__line"/>
      <path class="quest__trail"/>
      ${about.path.map(() => `<circle class="quest__dot" r="7"/>`).join("")}
      <g class="quest__ball">
        <circle class="quest__grab" r="34"/>
        <g class="quest__spin">
          <circle r="24"/>
          <path d="M-12 -12h.01M0 -16h.01M12 -12h.01M-17 0h.01M-6 -4h.01M6 -4h.01M17 1h.01M-12 12h.01M0 8h.01M12 12h.01M0 18h.01"/>
        </g>
      </g>
    </svg>
    ${about.path
      .map(
        (s, i) => `
      <button class="quest__stop" type="button" aria-pressed="${i === 0}" aria-controls="quest-story">
        <span class="quest__title">${esc(s.title)}</span>
        <span class="quest__detail">${esc(s.detail)}</span>
      </button>`
      )
      .join("")}
    <p class="note quest__hint" aria-hidden="true">${esc(about.pathHint)}</p>
  </div>
  <div class="quest__stories" id="quest-story" aria-live="polite">
    ${about.path
      .map(
        (s, i) => `
      <div class="quest__story${i === 0 ? " is-on" : ""}">
        <h3 class="quest__story-title">${esc(s.title)}</h3>
        <p>${esc(s.story)}</p>
        ${s.link ? `<a href="${esc(s.link.href)}">${esc(s.link.label)}</a>` : ""}
      </div>`
      )
      .join("")}
  </div>`;

const doodles = {
  pickleball: '<circle cx="42" cy="13" r="7"/><path d="M8 32C2 22 8 8 20 8s17 13 9 22c-4 4-8 4-11 4l-7 10-6-4 6-9zM40 11h.01M44 11h.01M42 15h.01"/>',
  travel: '<path d="M4 23L45 6L32 42L21 29zM45 6L21 29V41L27 35"/>',
  reading: '<path d="M25 13C19 8 11 8 4 10V39C11 37 19 37 25 42C31 37 39 37 46 39V10C39 8 31 8 25 13ZM25 13V42M10 18c4-1 7 0 10 2M10 26c4-1 7 0 10 2M40 18c-4-1-7 0-10 2"/>',
  friends: '<circle cx="16" cy="15" r="8"/><circle cx="36" cy="18" r="7"/><path d="M3 43C3 32 8 27 16 27s13 5 13 16M31 30c9-3 16 2 16 13M13 17c2 2 4 2 6 0M33 20c2 2 4 2 6 0"/>',
};

const facts = education.details.flatMap((d) =>
  d.value.split(" · ").map((v) => `<span class="sticker__small">${esc(d.label)}</span><span class="sticker__big">${esc(v)}</span>`)
);
const drawings = about.offClock.map(
  (o) => `<svg viewBox="0 0 50 50" width="56" height="56" fill="none" aria-hidden="true">${doodles[o.icon] ?? ""}</svg><span>${esc(o.label)}</span>`
);
// Mix them: a drawing after every other fact.
const pile = facts.flatMap((f, i) => {
  const drawing = i % 2 === 1 ? drawings.shift() : null;
  return [`<li class="sticker">${f}</li>`, drawing && `<li class="sticker sticker--drawing">${drawing}</li>`];
});
$("#about-pile").innerHTML = `
  <ul class="pile__list" aria-label="Education and interests">
    <li class="sticker sticker--school"><span class="sticker__small">${esc(education.degree)}</span><span class="sticker__big">${esc(education.school)}</span></li>
    ${pile.filter(Boolean).join("")}
    ${drawings.map((d) => `<li class="sticker sticker--drawing">${d}</li>`).join("")}
  </ul>`;

// 6. Contact ------------------------------------------------------------------
$("#contact-title").textContent = contact.heading;
$("#contact-blurb").textContent = contact.blurb;

$("#contact-emails").innerHTML = contact.emails
  .map(
    (e, i) => `
      <li class="contact__email-row">
        <span class="contact__email-label">${esc(e.label)}</span>
        <a class="contact__email" href="mailto:${esc(e.address)}">${esc(e.address)}</a>
        <button class="contact__copy" type="button" data-copy="${esc(e.address)}">Copy<span class="visually-hidden"> ${esc(e.label.toLowerCase())} email</span></button>
      </li>`
  )
  .join("");

const primaryEmail = contact.emails[0]?.address;
const buttons = [
  primaryEmail && `<a class="btn btn--primary" href="mailto:${esc(primaryEmail)}">Email me</a>`,
  contact.github && `<a class="btn btn--ghost" href="${esc(contact.github)}"${newTab(contact.github)}>GitHub &nearr;${newTabHint(contact.github)}</a>`,
  contact.linkedin && `<a class="btn btn--ghost" href="${esc(contact.linkedin)}"${newTab(contact.linkedin)}>LinkedIn &nearr;${newTabHint(contact.linkedin)}</a>`,
  contact.resume && `<a class="btn btn--ghost" href="${esc(contact.resume)}">Resume &darr;</a>`,
].filter(Boolean);
$("#contact-actions").innerHTML = `${buttons.join("")}<span class="visually-hidden" aria-live="polite" id="copy-status"></span>`;

document.querySelectorAll("[data-copy]").forEach((btn) => {
  const original = btn.innerHTML;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Copied";
      $("#copy-status").textContent = `${btn.dataset.copy} copied`;
    } catch {
      btn.textContent = "Select it"; // clipboard blocked: the address is still on screen to copy by hand
    }
    setTimeout(() => (btn.innerHTML = original), 2000);
  });
});

// Footer year -----------------------------------------------------------------
$("#year").textContent = new Date().getFullYear();

// Content is in place: show the page.
document.documentElement.classList.remove("js-pending");
playPath($(".quest"));

// Sticky nav: highlight the section currently in view --------------------------
const navLinks = [...document.querySelectorAll(".nav__links a")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));

const setActive = (id) => {
  navLinks.forEach((a) => {
    const on = a.getAttribute("href") === `#${id}`;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
};

// A thin band across the upper-middle of the viewport decides the "current" section.
const band = { rootMargin: "-40% 0px -55% 0px" };

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
}, band);
sections.forEach((s) => s && observer.observe(s));

// Clear the highlight when back at the hero.
new IntersectionObserver(([entry]) => entry.isIntersecting && setActive(""), band).observe($("#top"));

// Numbers the publications (oldest is 1) and adds the first-author filter.
// The site owner's name is the <em> in each author list. A paper counts as first author
// when that name comes first or carries the co-first-author mark (†).
document.addEventListener("DOMContentLoaded", () => {
  const list = document.querySelector(".publications");
  const filter = document.querySelector(".pub-filter");
  if (!list || !filter) return;

  const papers = [...list.querySelectorAll("ol.bibliography > li")];
  papers.forEach((paper, index) => {
    const number = document.createElement("span");
    number.className = "pub-number";
    number.textContent = `${papers.length - index}. `;
    paper.querySelector(".title")?.prepend(number);

    const author = paper.querySelector(".author");
    const self = author?.querySelector("em");
    const isFirst = self && (self.textContent.includes("†") || author.textContent.trim().startsWith(self.textContent.trim()));
    paper.classList.toggle("is-first-author", Boolean(isFirst));
  });

  const buttons = [...filter.querySelectorAll("button")];
  const counts = { all: papers.length, first: papers.filter((paper) => paper.classList.contains("is-first-author")).length };
  buttons.forEach((button) => {
    button.textContent += ` (${counts[button.dataset.filter]})`;
    button.addEventListener("click", () => {
      list.classList.toggle("first-author-only", button.dataset.filter === "first");
      buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    });
  });
  filter.hidden = false;
});

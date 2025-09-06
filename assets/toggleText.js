// toggleText.js
const __toggleStatus = Object.create(null);

function toggleText(key) {
  const area    = document.getElementById(`${key}-textArea`);
  const button  = document.getElementById(`${key}-toggleButton`);
  const full    = document.getElementById(`${key}-full`);
  const partial = document.getElementById(`${key}-partial`);

  if (!area || !button || !full) return false;

  const status = __toggleStatus[key] || "less";

  if (status === "less") {
    area.innerHTML = "";
    area.appendChild(full.content.cloneNode(true));
    button.innerText = "Show Less";
    __toggleStatus[key] = "more";
    button.setAttribute("aria-expanded", "true");
  } else {
    area.innerHTML = "";
    if (partial) {
      area.appendChild(partial.content.cloneNode(true));
    }
    button.innerText = "Show More";
    __toggleStatus[key] = "less";
    button.setAttribute("aria-expanded", "false");
  }
  return false; // prevent link from jumping
}


// When the page loads, insert all partial texts
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("template[id$='-partial']").forEach(tpl => {
    const key  = tpl.id.replace("-partial", "");
    const area = document.getElementById(`${key}-textArea`);
    if (area) {
      area.innerHTML = "";
      area.appendChild(tpl.content.cloneNode(true));
    }
  });
});

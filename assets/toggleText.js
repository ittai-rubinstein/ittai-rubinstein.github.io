// toggleText.js
const __toggleStatus = Object.create(null);

function toggleText(key) {
  const area    = document.getElementById(`${key}-textArea`);
  const button  = document.getElementById(`${key}-toggleButton`);
  const full    = document.getElementById(`${key}-full`);
  const partial = document.getElementById(`${key}-partial`);

  // Read attributes with defaults
  const openText   = button.getAttribute("opentext")   || "Show Less";
  const closedText = button.getAttribute("closedtext") || "Show More";

  if (!area || !button || !full) return false;

  // Ensure there's a label span we can safely update without affecting <a> styles
  let label = button.querySelector(".toggle-label");
  if (!label) {
    label = document.createElement("span");
    label.className = "toggle-label";
    // Move all current children of <a> into the span so we preserve the content
    while (button.firstChild) label.appendChild(button.firstChild);
    button.appendChild(label);
  }

  const status = __toggleStatus[key] || "less";

  if (status === "less") {
    area.innerHTML = "";
    area.appendChild(full.content.cloneNode(true));
    label.textContent = openText;   // ✅ safe assignment
    __toggleStatus[key] = "more";
    button.setAttribute("aria-expanded", "true");
  } else {
    area.innerHTML = "";
    if (partial) {
      area.appendChild(partial.content.cloneNode(true));
    }
    label.textContent = closedText; // ✅ safe assignment
    __toggleStatus[key] = "less";
    button.setAttribute("aria-expanded", "false");
  }

  // If your CSS bolds :focus, this prevents the link from staying bold after click
  button.blur();

  return false; // prevent link navigation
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

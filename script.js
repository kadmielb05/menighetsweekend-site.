async function loadProgram() {
  const cacheBuster = `?v=${Date.now()}`;

  try {
    const response = await fetch(`program.json${cacheBuster}`, { cache: "no-store" });
    if (!response.ok) {
      throw new Error("Kunne ikke lese programfilen.");
    }

    const data = await response.json();
    renderProgram(data);
  } catch (error) {
    renderError(error);
  }
}

function renderProgram(data) {
  const title = document.getElementById("title");
  const subtitle = document.getElementById("subtitle");
  const container = document.getElementById("program");
  const footer = document.getElementById("footer-text");
  const lastUpdated = document.getElementById("last-updated");

  title.textContent = data.title ?? "Program";
  subtitle.textContent = data.subtitle ?? "";
  footer.textContent = data.footer ?? "";
  lastUpdated.textContent = new Date().toLocaleString("nb-NO");

  container.innerHTML = "";

  (data.days ?? []).forEach((day, index) => {
    const card = document.createElement("article");
    card.className = "day-card";
    card.style.animationDelay = `${index * 120}ms`;

    const dayTitle = document.createElement("h2");
    dayTitle.className = "day-title";
    dayTitle.textContent = day.name ?? "Dag";

    const list = document.createElement("ul");
    list.className = "program-list";

    (day.items ?? []).forEach((item) => {
      const li = document.createElement("li");
      li.className = "program-item";

      const time = document.createElement("span");
      time.className = "time";
      time.textContent = item.time ?? "";

      const text = document.createElement("span");
      text.className = "text";
      text.textContent = item.text ?? "";

      li.append(time, text);
      list.appendChild(li);
    });

    card.append(dayTitle, list);
    container.appendChild(card);
  });
}

function renderError(error) {
  const container = document.getElementById("program");
  container.innerHTML = "";

  const card = document.createElement("article");
  card.className = "day-card";
  card.style.opacity = "1";
  card.style.transform = "none";

  const title = document.createElement("h2");
  title.className = "day-title";
  title.textContent = "Kunne ikke laste programmet";

  const text = document.createElement("p");
  text.className = "text";
  text.textContent = error.message;

  card.append(title, text);
  container.appendChild(card);
}

loadProgram();

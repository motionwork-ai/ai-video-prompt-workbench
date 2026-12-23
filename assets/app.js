(() => {
  const prompts = window.PROMPT_LIBRARY || [];
  const categories = ["All", ...new Set(prompts.map((item) => item.category))];
  const state = { category: "All", query: "", aspect: "", duration: "", favoritesOnly: false };
  const favorites = new Set(JSON.parse(localStorage.getItem("prompt-workbench-favorites") || "[]"));
  const grid = document.querySelector("#promptGrid");
  const empty = document.querySelector("#emptyState");
  const count = document.querySelector("#resultCount");
  const toast = document.querySelector("#toast");

  document.querySelector("#statPrompts").textContent = prompts.length;

  const categoryRow = document.querySelector("#categories");
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === state.category));
    button.addEventListener("click", () => {
      state.category = category;
      categoryRow.querySelectorAll(".chip").forEach((chip) => chip.setAttribute("aria-pressed", String(chip === button)));
      render();
    });
    categoryRow.append(button);
  });

  const bind = (selector, key, event = "input") => {
    document.querySelector(selector).addEventListener(event, (e) => {
      state[key] = e.target.type === "checkbox" ? e.target.checked : e.target.value.trim().toLowerCase();
      render();
    });
  };
  bind("#search", "query");
  bind("#aspect", "aspect", "change");
  bind("#duration", "duration", "change");
  bind("#favoritesOnly", "favoritesOnly", "change");

  document.querySelector("#clearFilters").addEventListener("click", () => {
    Object.assign(state, { category: "All", query: "", aspect: "", duration: "", favoritesOnly: false });
    document.querySelector("#search").value = "";
    document.querySelector("#aspect").value = "";
    document.querySelector("#duration").value = "";
    document.querySelector("#favoritesOnly").checked = false;
    categoryRow.querySelectorAll(".chip").forEach((chip, index) => chip.setAttribute("aria-pressed", String(index === 0)));
    render();
  });

  document.querySelector("#randomPrompt").addEventListener("click", () => {
    const item = prompts[Math.floor(Math.random() * prompts.length)];
    document.querySelector("#search").value = item.title;
    state.query = item.title.toLowerCase();
    render();
    document.querySelector("#library").scrollIntoView({ behavior: "smooth" });
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2200);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied`);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      showToast(`${label} copied`);
    }
  }

  function matches(item) {
    const haystack = [item.title, item.category, item.useCase, item.prompt, item.negative, item.tip, ...item.tags].join(" ").toLowerCase();
    return (state.category === "All" || item.category === state.category)
      && (!state.query || haystack.includes(state.query))
      && (!state.aspect || item.aspect === state.aspect)
      && (!state.duration || item.duration === state.duration)
      && (!state.favoritesOnly || favorites.has(item.id));
  }

  function card(item) {
    const article = document.createElement("article");
    article.className = "card";
    const favorite = favorites.has(item.id);
    article.innerHTML = `
      <div class="card-top"><span class="badge"></span><button class="favorite" type="button" aria-label="Toggle favorite"></button></div>
      <h2></h2><p class="use"></p>
      <div class="meta"><span></span><span></span></div>
      <p class="prompt"></p>
      <p class="negative"><strong>Avoid:</strong> <span></span></p>
      <p class="tip"><strong>Creator tip:</strong> <span></span></p>
      <p class="tags"></p>
      <div class="card-actions"><button class="button primary copy-prompt" type="button">Copy prompt</button><button class="button copy-negative" type="button">Copy avoid list</button></div>`;
    article.querySelector(".badge").textContent = item.category;
    article.querySelector("h2").textContent = item.title;
    article.querySelector(".use").textContent = item.useCase;
    article.querySelectorAll(".meta span")[0].textContent = item.duration;
    article.querySelectorAll(".meta span")[1].textContent = item.aspect;
    article.querySelector(".prompt").textContent = item.prompt;
    article.querySelector(".negative span").textContent = item.negative;
    article.querySelector(".tip span").textContent = item.tip;
    article.querySelector(".tags").textContent = item.tags.map((tag) => `#${tag}`).join(" ");
    const favButton = article.querySelector(".favorite");
    favButton.textContent = favorite ? "★" : "☆";
    favButton.setAttribute("aria-pressed", String(favorite));
    favButton.addEventListener("click", () => {
      favorites.has(item.id) ? favorites.delete(item.id) : favorites.add(item.id);
      localStorage.setItem("prompt-workbench-favorites", JSON.stringify([...favorites]));
      render();
    });
    article.querySelector(".copy-prompt").addEventListener("click", () => copyText(item.prompt, "Prompt"));
    article.querySelector(".copy-negative").addEventListener("click", () => copyText(item.negative, "Avoid list"));
    return article;
  }

  function render() {
    const visible = prompts.filter(matches);
    grid.replaceChildren(...visible.map(card));
    empty.hidden = visible.length !== 0;
    count.textContent = `${visible.length} of ${prompts.length} prompts shown`;
  }

  render();
})();

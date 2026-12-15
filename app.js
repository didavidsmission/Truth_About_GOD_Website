(() => {
  const stories = window.GOSPEL_STORIES || [];
  const nav = document.getElementById("storyNav");
  const content = document.getElementById("storyContent");
  const sidebar = document.getElementById("sidebar");
  let activeId = stories[0]?.id;

  const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[ch]));

  function renderNav() {
    nav.innerHTML = stories.map((story, index) => `
      <a class="story-link ${story.id === activeId ? "active" : ""}" href="#story-area" data-story="${escapeHtml(story.id)}">
        <span class="story-number">${String(index + 1).padStart(2, "0")}</span>
        <span><strong>${escapeHtml(story.title)}</strong><small>${escapeHtml(story.category || "GOSPEL STORY")}</small></span>
      </a>`).join("") || `<div class="empty-note">New stories will appear here as they are added.</div>`;
    nav.querySelectorAll("[data-story]").forEach(link => link.addEventListener("click", event => {
      event.preventDefault();
      showStory(link.dataset.story);
      sidebar.classList.remove("open");
      document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
    }));
  }

  function renderStory(story) {
    const chapters = story.chapters || [];
    const workflow = chapters.map((chapter, i) =>
      `<a href="#chapter-${i + 1}">${String(i + 1).padStart(2, "0")} · ${escapeHtml(chapter.title.split("·")[0].trim())}</a>${i < chapters.length - 1 ? '<span class="arrow">→</span>' : ""}`
    ).join("");
    const chapterHtml = chapters.map((chapter, i) => `
      <section class="chapter" id="chapter-${i + 1}" style="--chapter:${escapeHtml(chapter.color || "#66547d")};--chapter-pale:${escapeHtml(chapter.pale || "#eee8f8")}">
        <div class="chapter-heading">
          <span class="chapter-number">${i + 1}</span>
          <div><h3>${escapeHtml(chapter.title)}</h3><div class="chapter-subtitle">${escapeHtml(chapter.short || "")}</div></div>
        </div>
        <div class="chapter-body">
          ${(chapter.paragraphs || []).map(p => `<p>${escapeHtml(p)}</p>`).join("")}
          <div class="scripture"><blockquote>“${escapeHtml(chapter.verse || "")}”</blockquote><cite>${escapeHtml(chapter.reference || "")}</cite></div>
        </div>
      </section>`).join("");

    const video = story.youtubeUrl && /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(story.youtubeUrl)
      ? `<a class="video-link" href="${escapeHtml(story.youtubeUrl)}" target="_blank" rel="noopener noreferrer">▶ Watch the related video <span>↗</span></a>` : "";

    content.innerHTML = `
      <div class="story-kicker">${escapeHtml(story.category || "THE GOSPEL STORY")}</div>
      <h1 class="story-title">${escapeHtml(story.title)}</h1>
      <p class="story-intro">${escapeHtml(story.intro || story.subtitle || "")}</p>
      ${video}
      <div class="workflow" aria-label="Story sections">${workflow}</div>
      ${chapterHtml}
      <div class="reflection"><h3>${escapeHtml(story.reflectionTitle || "Reflect and respond")}</h3><p>${escapeHtml(story.reflection || "")}</p></div>
      <div class="closing">${escapeHtml(story.closing || "GROW IN THE GRACE AND KNOWLEDGE OF JESUS CHRIST")}</div>`;
  }

  function showStory(id) {
    const story = stories.find(item => item.id === id);
    if (!story) return;
    activeId = id;
    renderNav();
    renderStory(story);
  }

  document.getElementById("beginBtn").addEventListener("click", () => {
    document.getElementById("story-area").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("exploreTop").addEventListener("click", event => {
    event.preventDefault();
    document.getElementById("story-area").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("brandHome").addEventListener("click", event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.getElementById("menuToggle").addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    document.getElementById("menuToggle").setAttribute("aria-expanded", String(open));
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  renderNav();
  if (activeId) showStory(activeId);
  else content.innerHTML = `<div class="empty-note">Your first story will appear here. Add it to stories.js to get started.</div>`;
})();

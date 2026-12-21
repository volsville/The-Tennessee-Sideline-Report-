(function(){
  const articles = Array.isArray(window.TSR_ARTICLES) ? window.TSR_ARTICLES : [];
  const container = document.getElementById("stories");
  const filters = document.getElementById("filters");
  const navLinks = document.getElementById("nav-links");
  const menuToggle = document.getElementById("menu-toggle");
  const dateEl = document.getElementById("today-date");
  const yearEl = document.getElementById("year");
  const ticker = document.getElementById("ticker-text");
  if(dateEl) dateEl.textContent = new Intl.DateTimeFormat("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"}).format(new Date());
  if(yearEl) yearEl.textContent = new Date().getFullYear();
  if(ticker && articles.length) ticker.textContent = articles[0].title;

  function render(category){
    const shown = category === "All" ? articles : articles.filter(a => a.category === category);
    container.innerHTML = "";
    if(!shown.length){ container.innerHTML = '<div class="empty-state">No stories in this section yet. Check back soon!</div>'; return; }
    shown.forEach(article => {
      const card = document.createElement("article");
      card.className = "story-card";
      const img = article.image ? `style="background-image:url('${String(article.image).replace(/'/g,"%27")}')"` : "";
      card.innerHTML = `<div class="story-image" ${img}><span class="story-tag">${escapeHtml(article.category || "Tennessee")}</span></div>
        <div class="story-body"><div class="story-meta">${escapeHtml(article.date || "The Sideline Report")}</div>
        <h3>${escapeHtml(article.title)}</h3><p>${escapeHtml(article.excerpt || "")}</p>
        <a class="read-link" href="mailto:editor@tennesseesidelinereport.example?subject=${encodeURIComponent("Story inquiry: "+article.title)}">READ THE STORY <span>→</span></a></div>`;
      container.appendChild(card);
    });
  }
  function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  render("All");
  if(filters){
    filters.addEventListener("click",e=>{
      const btn=e.target.closest("button[data-filter]"); if(!btn)return;
      filters.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b===btn));
      render(btn.dataset.filter);
    });
  }
  document.querySelectorAll(".nav-links a[data-filter]").forEach(link=>{
    link.addEventListener("click",()=>{
      const category=link.dataset.filter;
      filters.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.filter===category));
      render(category);
      document.getElementById("section-title").textContent=category.toUpperCase();
      if(navLinks) navLinks.classList.remove("open");
      if(menuToggle) menuToggle.setAttribute("aria-expanded","false");
    });
  });
  if(menuToggle) menuToggle.addEventListener("click",()=>{
    const open=navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded",String(open));
  });
})();
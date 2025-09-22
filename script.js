const TOOLS_PER_PAGE = 6;
const categoriesEl = document.getElementById("categories");
const searchEl = document.getElementById("search");
const filterEl = document.getElementById("categoryFilter");
const clearBtn = document.getElementById("clearBtn");
let currentPage = {};

// Full 10-category DATA array
const DATA = [
  {
    category: "AI Assistants",
    tools: [
      {name:"ChatGPT", url:"https://chat.openai.com", desc:"AI-powered conversational assistant", tags:["Free","Popular"], screenshot:"https://via.placeholder.com/400x200?text=ChatGPT"},
      {name:"Claude", url:"https://claude.ai", desc:"Advanced AI assistant by Anthropic", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Claude"},
      {name:"Grok", url:"https://grok.ai", desc:"AI assistant with reasoning capabilities", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Grok"},
      {name:"Gemini", url:"https://gemini.ai", desc:"Google's AI assistant for Workspace", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Gemini"},
      {name:"Jasper", url:"https://www.jasper.ai", desc:"AI writing assistant for content creation", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Jasper"}
    ]
  },
  {
    category: "Image Generators",
    tools: [
      {name:"Midjourney", url:"https://www.midjourney.com", desc:"AI image generation through prompts", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Midjourney"},
      {name:"DALL·E", url:"https://openai.com/dall-e", desc:"Create images from textual descriptions", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=DALL·E"},
      {name:"Stable Diffusion", url:"https://stability.ai", desc:"Open-source image generation model", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Stable+Diffusion"},
      {name:"Deep Dream Generator", url:"https://deepdreamgenerator.com", desc:"Transform photos into dream-like images", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Deep+Dream+Generator"},
      {name:"Artbreeder", url:"https://www.artbreeder.com", desc:"Collaborative AI art creation platform", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Artbreeder"}
    ]
  },
  {
    category: "Video Generators",
    tools: [
      {name:"Synthesia", url:"https://www.synthesia.io", desc:"Create AI-generated videos with avatars", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Synthesia"},
      {name:"Runway", url:"https://runwayml.com", desc:"AI tools for video editing and generation", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Runway"},
      {name:"Pictory", url:"https://pictory.ai", desc:"Convert scripts into engaging videos", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Pictory"},
      {name:"Descript", url:"https://www.descript.com", desc:"All-in-one audio and video editing", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Descript"},
      {name:"Lumen5", url:"https://www.lumen5.com", desc:"AI-powered video creation platform", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Lumen5"}
    ]
  },
  {
    category: "SEO Tools",
    tools: [
      {name:"Surfer SEO", url:"https://surferseo.com", desc:"AI-powered SEO optimization platform", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Surfer+SEO"},
      {name:"Frase", url:"https://www.frase.io", desc:"AI content and SEO research tool", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Frase"},
      {name:"Clearscope", url:"https://www.clearscope.io", desc:"SEO content optimization tool", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Clearscope"},
      {name:"MarketMuse", url:"https://www.marketmuse.com", desc:"AI content research and optimization", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=MarketMuse"},
      {name:"SEMrush", url:"https://www.semrush.com", desc:"Comprehensive SEO and marketing toolkit", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=SEMrush"}
    ]
  },
  {
    category: "Content Writing",
    tools: [
      {name:"Copy.ai", url:"https://www.copy.ai", desc:"AI copywriting assistant", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Copy.ai"},
      {name:"Writesonic", url:"https://writesonic.com", desc:"AI writing tool for marketers", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Writesonic"},
      {name:"Rytr", url:"https://rytr.me", desc:"AI writing assistant for content creation", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Rytr"},
      {name:"Ink", url:"https://inkforall.com", desc:"AI-powered writing and SEO tool", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Ink"},
      {name:"Anyword", url:"https://www.anyword.com", desc:"AI copywriting for ads and landing pages", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Anyword"}
    ]
  },
  {
    category: "Audio Tools",
    tools: [
      {name:"Descript Overdub", url:"https://www.descript.com/overdub", desc:"AI voice cloning for audio editing", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Overdub"},
      {name:"Podcastle", url:"https://podcastle.ai", desc:"AI-powered podcast creation platform", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Podcastle"},
      {name:"AIVA", url:"https://www.aiva.ai", desc:"AI composer for music generation", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=AIVA"},
      {name:"Boomy", url:"https://boomy.com", desc:"Instant AI music generation", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Boomy"},
      {name:"Sonantic", url:"https://www.sonantic.io", desc:"AI voices for games and films", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Sonantic"}
    ]
  },
  {
    category: "Website Builders",
    tools: [
      {name:"Wix ADI", url:"https://wix.com", desc:"AI website assistant", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Wix+ADI"},
      {name:"Durable", url:"https://durable.co", desc:"AI website generator", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Durable"},
      {name:"Uizard", url:"https://uizard.io", desc:"Convert designs to code", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Uizard"},
      {name:"TeleportHQ", url:"https://teleporthq.io", desc:"AI for frontend dev", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=TeleportHQ"},
      {name:"Bookmark", url:"https://www.bookmark.com", desc:"AI website creation platform", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Bookmark"}
    ]
  },
  {
    category: "Design Tools",
    tools: [
      {name:"Canva", url:"https://www.canva.com", desc:"AI graphic design platform", tags:["Free","Popular"], screenshot:"https://via.placeholder.com/400x200?text=Canva"},
      {name:"Figma AI", url:"https://www.figma.com", desc:"AI features integrated in Figma", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Figma+AI"},
      {name:"Remove.bg", url:"https://www.remove.bg", desc:"AI background removal tool", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Remove.bg"},
      {name:"Looka", url:"https://looka.com", desc:"AI logo creation tool", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Looka"},
      {name:"Designify", url:"https://www.designify.com", desc:"AI-powered design enhancer", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Designify"}
    ]
  },
  {
    category: "Data & Analytics",
    tools: [
      {name:"Tableau AI", url:"https://www.tableau.com", desc:"AI-powered data visualization", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Tableau+AI"},
      {name:"Power BI AI", url:"https://powerbi.microsoft.com", desc:"Microsoft AI analytics platform", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=Power+BI"},
      {name:"Zoho Analytics", url:"https://www.zoho.com/analytics", desc:"AI-driven business analytics", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Zoho+Analytics"},
      {name:"Google Analytics 4", url:"https://analytics.google.com", desc:"AI insights for website analytics", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=GA4"},
      {name:"ThoughtSpot", url:"https://www.thoughtspot.com", desc:"Search-driven analytics platform", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=ThoughtSpot"}
    ]
  },
  {
    category: "Education & Learning",
    tools: [
      {name:"Khanmigo", url:"https://www.khanacademy.org", desc:"AI tutor integrated with Khan Academy", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Khanmigo"},
      {name:"Socratic", url:"https://socratic.org", desc:"AI homework assistant", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Socratic"},
      {name:"Quizlet", url:"https://quizlet.com", desc:"AI-powered flashcards and study tools", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Quizlet"},
      {name:"Duolingo Max", url:"https://www.duolingo.com", desc:"AI features for language learning", tags:["Free"], screenshot:"https://via.placeholder.com/400x200?text=Duolingo+Max"},
      {name:"EdTech AI", url:"https://www.edtech.ai", desc:"AI tools for teachers and students", tags:["Paid"], screenshot:"https://via.placeholder.com/400x200?text=EdTech+AI"}
    ]
  }
];

// JS logic: rendering, modal, search, filter, pagination
function render(search = "", filter = "") {
  categoriesEl.innerHTML = "";
  const query = search.toLowerCase();

  DATA.forEach(cat => {
    if (filter && filter !== cat.category) return;

    const tools = cat.tools.filter(
      t =>
        t.name.toLowerCase().includes(query) ||
        t.desc.toLowerCase().includes(query) ||
        cat.category.toLowerCase().includes(query)
    );

    if (!tools.length) return;

    if (!(cat.category in currentPage)) currentPage[cat.category] = 1;
    const page = currentPage[cat.category];
    const totalPages = Math.ceil(tools.length / TOOLS_PER_PAGE);
    const start = (page - 1) * TOOLS_PER_PAGE;
    const visible = tools.slice(start, start + TOOLS_PER_PAGE);

    const card = document.createElement("div");
    card.className = "category-card";

    const header = document.createElement("div");
    header.className = "category-header";
    header.innerHTML = `<h3 class="category-title">${cat.category}</h3><span>${tools.length} tools</span>`;
    card.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "tools-grid";
    visible.forEach(tool => {
      const div = document.createElement("div");
      div.className = "tool";
      div.innerHTML = `
        <h4>${tool.name}</h4>
        <p>${tool.desc}</p>
        <div class="tags">${tool.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
      `;
      div.onclick = () => openModal(tool);
      grid.appendChild(div);
    });
    card.appendChild(grid);

    if (totalPages > 1) {
      const nav = document.createElement("div");
      nav.className = "pagination";

      const prev = document.createElement("button");
      prev.textContent = "← Prev";
      prev.disabled = page === 1;
      prev.onclick = () => { currentPage[cat.category]--; render(searchEl.value, filterEl.value); };

      const next = document.createElement("button");
      next.textContent = "Next →";
      next.disabled = page === totalPages;
      next.onclick = () => { currentPage[cat.category]++; render(searchEl.value, filterEl.value); };

      nav.appendChild(prev);
      nav.appendChild(document.createTextNode(`Page ${page}/${totalPages}`));
      nav.appendChild(next);
      card.appendChild(nav);
    }

    categoriesEl.appendChild(card);
  });
}

// Modal
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function openModal(tool) {
  modalBody.innerHTML = `
    <h2>${tool.name}</h2>
    <p>${tool.desc}</p>
    <div class="tags">${tool.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
    <img src="${tool.screenshot}" alt="${tool.name} screenshot">
    <p><a href="${tool.url}" target="_blank">Visit ${tool.name} ↗</a></p>
    <p><strong>⭐ Ratings:</strong> ${Math.floor(Math.random()*3)+3}/5</p>
  `;
  modal.classList.remove("hidden");
}
modalClose.onclick = () => modal.classList.add("hidden");
modal.onclick = (e) => { if (e.target === modal) modal.classList.add("hidden"); };

// Filters
DATA.forEach(cat => {
  const opt = document.createElement("option");
  opt.value = cat.category;
  opt.textContent = cat.category;
  filterEl.appendChild(opt);
});

searchEl.addEventListener("input", () => render(searchEl.value, filterEl.value));
filterEl.addEventListener("change", () => render(searchEl.value, filterEl.value));
clearBtn.addEventListener("click", () => { searchEl.value = ""; filterEl.value = ""; render(); });

render();

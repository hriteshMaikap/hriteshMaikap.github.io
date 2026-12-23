const projectsData = [
  {
    kicker: 'Social analytics · 2025',
    title: 'Automotive Sentiment Analytics',
    summary: "Team-built platform analysing social media opinion across car brands. Winner, COEP Mindspark '25.",
    result: 'Worked on the backend data pipeline and PostgreSQL design, and on using an LLM to turn natural-language questions into guarded, read-only SQL.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Transformers', 'Mistral']
    // Add once the repository is public: link: 'https://github.com/hriteshMaikap/sentiment-analytics'
  },
  {
    kicker: 'Agentic ops · 2025',
    title: 'Organisational Agents',
    summary: 'Developed a multi-agent system using Python and the smolagents framework to automate and unify productivity workflows across Notion and email.',
    result: 'Engineered a CodeAgent with Notion task management and automated email-to-task workflows using Groq and Llama 3.3.',
    tech: ['Python', 'smolagents', 'Groq', 'Llama 3.3', 'Notion API'],
    link: 'https://github.com/hriteshMaikap/organisational-agents'
  },
  {
    kicker: 'Speech systems · 2025',
    title: 'Marathi ASR',
    summary: 'Fine-tuned a Wav2Vec2-BERT model for Automatic Speech Recognition (ASR) on a custom Marathi dataset, managing the full MLOps pipeline.',
    result: 'Built the data-quality and MLOps pipeline, then versioned and deployed the dataset, tokenizer and model to Hugging Face Hub.',
    tech: ['PyTorch', 'Transformers', 'HF Hub', 'Datasets'],
    link: 'https://huggingface.co/hriteshMaikap/marathi-asr-model'
  },
  {
    kicker: 'DevOps automation · 2025',
    title: 'Notion-to-GitHub Pages',
    summary: 'Developed a Python CLI application that automates content publishing workflows by integrating Notion REST APIs with GitHub Pages deployment, eliminating manual export processes.',
    result: 'Built type-safe data processing pipeline using Pydantic models to parse Notion blocks and convert rich text, equations, and media to clean Markdown format.',
    tech: ['Python', 'httpx', 'Pydantic', 'Git', 'Notion API'],
    link: 'https://github.com/hriteshMaikap/notion-to-gh-pages'
  }
];

export function initializeProjects() {
  const container = document.getElementById('projects-scroll');
  if (!container) return;

  projectsData.forEach((project) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.innerHTML = `
      <p class="project-kicker">${project.kicker}</p>
      <h3 class="project-title">${project.title}</h3>
      <p class="project-description">${project.summary}</p>
      <p class="project-meta">${project.result}</p>
      <div class="project-tech">
        ${project.tech.map((tech) => `<span class="tech-tag">${tech}</span>`).join('')}
      </div>
      ${project.link ? `<a href="${project.link}" class="project-link" target="_blank" rel="noopener">See the build</a>` : ''}
    `;

    container.appendChild(card);
  });

  const cards = Array.from(container.children);
  if (!cards.length) return;

  // The parent element is the one that scrolls, not the flex row inside it
  const scroller = container.parentElement;
  const scrollLeftBtn = document.getElementById('scroll-left');
  const scrollRightBtn = document.getElementById('scroll-right');
  let currentIndex = 0;

  const scrollToCard = (nextIndex) => {
    if (!cards.length) return;
    currentIndex = (nextIndex + cards.length) % cards.length;
    cards[currentIndex].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  scrollLeftBtn?.addEventListener('click', () => scrollToCard(currentIndex - 1));
  scrollRightBtn?.addEventListener('click', () => scrollToCard(currentIndex + 1));

  const syncIndex = () => {
    currentIndex = closestCardIndex(cards, scroller);
  };

  // Wait for scrolling to settle so quick arrow clicks are not overridden
  let settleTimer;
  scroller.addEventListener('scroll', () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(syncIndex, 120);
  });
}

function closestCardIndex(cards, scroller) {
  // At either end, several cards are visible, so pick the outermost one
  const maxScroll = scroller.scrollWidth - scroller.clientWidth;
  if (scroller.scrollLeft <= 1) return 0;
  if (scroller.scrollLeft >= maxScroll - 1) return cards.length - 1;

  const box = scroller.getBoundingClientRect();
  const center = box.left + box.width / 2;
  const distance = (card) => {
    const rect = card.getBoundingClientRect();
    return Math.abs(rect.left + rect.width / 2 - center);
  };
  return cards.reduce((best, card, i) => (distance(card) < distance(cards[best]) ? i : best), 0);
}

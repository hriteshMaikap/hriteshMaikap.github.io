// Journey/Work Experience roadmap
export function initializeJourney() {
  const journeyData = [
    {
      company: 'Siemens DISW',
      role: 'Associate AI Consultant',
      date: 'Jul 2026 — Present',
      description: 'Own the multi-agent AI assistant for Teamcenter Pipeline Designer, which turns plain-language requests into working pipelines.',
      tags: ['Multi-Agent', 'LangGraph', 'Evaluation', 'CI/CD'],
      highlights: [
        'Live with 10 subject matter experts continuously testing the system, with at least 30% effort reduction.',
        'Designed efficient tools and specialised sub-agents under a LangGraph supervisor, reaching 90% accuracy on 100+ real-life test cases.',
        'Built LLM evaluation into CI/CD with DeepEval, with Arize for monitoring, and routed work across models to cut cost and latency.',
        'Prototyped a cloud platform where teams can create agents and workflows and connect MCP servers.'
      ]
    },
    {
      company: 'Siemens DISW',
      role: 'AI Engineer Intern',
      date: 'Jun 2025 — Jun 2026',
      description: 'Developed the Pipeline Designer AI assistant from the ground up on Azure.',
      tags: ['RAG', 'LangGraph', 'Azure AI Search'],
      highlights: [
        'Built a streaming REST API on Azure Functions with stateful conversations in Cosmos DB.',
        'Built the RAG pipeline on Azure AI Search with per-user isolation, change detection and automatic updates across 30–40 GB of data.',
        'Designed the search index around the nature of the data, combining hybrid search with semantic re-ranking.'
      ]
    },
    {
      company: 'ISRO · NRSC',
      role: 'Project Intern',
      date: 'Dec 2024 — Jan 2025',
      description: 'Bridged geospatial analysts with automation by wrapping Google Earth Engine and LLM routing into clean APIs.',
      tags: ['Flask', 'GEE', 'LLMs'],
      highlights: [
        'Built Flask + PostgreSQL services that translate natural language into geospatial queries.',
        'Integrated LLM orchestration to automate report-ready insights.',
        'Modularised the codebase with Agile rituals and improved performance by 20%.'
      ]
    },
    {
      company: 'VIT Pune',
      role: 'B.E. AI & DS · 9.4 CGPA',
      date: '2022 — 2026',
      description: 'High-agency undergrad experience: research, hackathons, and community work that keep me experimenting.',
      tags: ['Research', 'Hackathons', 'Leadership'],
      highlights: [
        'CGPA 9.4 with three publications, two of them Scopus indexed.',
        'Top finishes across Citi Innovation Challenge and ISRO hackathons.',
        'Built communities around GenAI tooling and open-source contributions.'
      ]
    }
  ];

  const container = document.getElementById('journey-container');
  if (!container) return;

  journeyData.forEach((item, index) => {
    const journeyItem = document.createElement('div');
    journeyItem.className = 'journey-item';
    journeyItem.style.animationDelay = `${index * 0.2}s`;
    
    journeyItem.innerHTML = `
      <div class="journey-timeline">
        <span class="journey-date">${item.date}</span>
        <span class="journey-marker"></span>
      </div>
      <div class="journey-content">
        <div class="journey-company">${item.company}</div>
        <div class="journey-role">${item.role}</div>
        <p class="journey-description">${item.description}</p>
        <div class="journey-tags">
          ${item.tags.map(tag => `<span class="journey-tag">${tag}</span>`).join('')}
        </div>
        <ul class="journey-highlights">
          ${item.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
        </ul>
      </div>
    `;
    
    container.appendChild(journeyItem);
  });
}

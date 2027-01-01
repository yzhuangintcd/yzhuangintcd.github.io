/* ==========================================================================
   data.js — Every piece of CV content on the site lives here.
   Update this file when your CV changes; the pages render from it.
   ========================================================================== */

window.SITE_DATA = {
  name: "Yuchen Zhuang",
  email: "yzhuang@tcd.ie",
  cv: "CV.pdf",

  socials: [
    {
      label: "GitHub",
      handle: "yzhuangintcd",
      url: "https://github.com/yzhuangintcd",
      icon: "fab fa-github",
    },
    {
      label: "LinkedIn",
      handle: "paddyzhuang",
      url: "https://www.linkedin.com/in/paddyzhuang",
      icon: "fab fa-linkedin",
    },
    {
      label: "Instagram",
      handle: "@justpaddyplz",
      url: "https://www.instagram.com/justpaddyplz/",
      icon: "fab fa-instagram",
    },
    {
      label: "TikTok",
      handle: "@just_hoopz",
      url: "https://www.tiktok.com/@just_hoopz",
      icon: "fab fa-tiktok",
    },
  ],

  // Newest first. `summary` is used on the home page, `points` on About.
  experience: [
    {
      id: "ibm",
      company: "IBM",
      role: "Software Developer Intern",
      team: "watsonx Assistant & watsonx Orchestrate UI",
      place: "Dublin",
      start: "Jan 2026",
      end: "Aug 2026",
      image: "Images/pic2.jpg",
      summary:
        "Eight months on the front end of IBM's enterprise AI assistants: a React 18 migration, a testing overhaul and monthly production releases.",
      points: [
        "Cut time-to-resolution for production UI issues by 35% by building Docker- and Rancher-based debugging workflows augmented with internal AI tooling.",
        "Led the diagnosis and fix of post-upgrade regressions during a React 17 to React 18 migration across a large enterprise codebase, without disrupting release schedules.",
        "Converted 35+ legacy Enzyme unit tests to React Testing Library, removing flaky failures and raising confidence in the CI pipeline.",
        "Shipped UI and accessibility fixes through GitHub pull requests as part of IBM Cloud's monthly production release cadence.",
        "Reviewed 15+ pull requests with senior engineers in Ireland and the US, and mentored fellow interns along the way.",
      ],
      stack: [
        "React",
        "TypeScript",
        "React Testing Library",
        "Docker",
        "Rancher",
        "IBM Cloud",
      ],
    },
    {
      id: "microsoft",
      company: "Microsoft",
      role: "Software Engineer Intern",
      team: "Windows Servicing and Delivery",
      place: "Dublin",
      start: "Jul 2025",
      end: "Sep 2025",
      image: "Images/pic12.jpg",
      summary:
        "Built APIs and dashboards for FastRecovery, the system that automatically retries failed Windows OS builds.",
      points: [
        "Contributed to FastRecovery, an automated resilience system that retries failed Windows OS builds up to 5 times before recording the failure reason in Cosmos DB.",
        "Built and tested 6+ REST API endpoints in C#/.NET that securely expose millions of build recovery records for downstream analysis.",
        "Designed a Razor-based monitoring dashboard that turned raw failure logs into build statistics, cutting build-health data retrieval time by 50%.",
        "Built a TypeScript UI handoff tool that improved release coordination for 50+ engineers and was adopted across 3 global engineering sites.",
        "Refined design specs with senior engineers to keep the system maintainable and easy to extend.",
      ],
      stack: ["C#", ".NET", "Razor", "Cosmos DB", "TypeScript", "REST APIs"],
    },
    {
      id: "toast",
      company: "Toast",
      role: "Student Project Coordinator & Reviewer",
      team: "Toast × Trinity College Dublin",
      place: "Dublin",
      start: "Jan 2025",
      end: "Apr 2025",
      image: "Images/pic3.jpg",
      summary:
        "Ran sprints for a 7-person team on an industry project with Toast. We shipped every planned feature and placed top 10.",
      points: [
        "Led sprint planning and Kanban coordination for a 7-member engineering team, delivering 100% of planned scope across a 12-week cycle.",
        "Wrote client-facing handover and technical setup documentation that served as the project's first operating procedures.",
        "Reviewed and merged 20+ pull requests, keeping documentation, version control and testing practices consistent across the team.",
      ],
      stack: ["Agile", "Kanban", "Code review", "Technical writing"],
    },
  ],

  education: [
    {
      school: "Trinity College Dublin",
      degree: "M.Sc. Computer Science",
      start: "Sep 2026",
      end: "May 2027",
      note: "In progress",
      place: "Ireland",
    },
    {
      school: "National University of Singapore",
      degree: "Exchange semester",
      start: "Aug 2024",
      end: "Dec 2024",
      note: "GPA 3.5",
      place: "Singapore",
    },
    {
      school: "Trinity College Dublin",
      degree: "B.A. Computer Science",
      start: "Sep 2022",
      end: "Apr 2026",
      note: "First Class Honours (1:1)",
      place: "Ireland",
    },
  ],

  awards: [
    {
      year: "2026",
      title: "HackEurope",
      detail:
        "Co-Built Intelliview at Europe's largest student hackathon, alongside 1,000+ students across Dublin, Stockholm and Paris.",
    },
    {
      year: "2025",
      title: "Software Engineering Industry Award: Top 10",
      detail: "For our industry project with Toast.",
    },
    {
      year: "2024",
      title: "Software Engineering Industry Award: Winner",
      detail: "For CodeCraft, our industry project with IBM.",
    },
  ],

  skills: [
    {
      group: "Languages",
      items: [
        "Java",
        "Python",
        "TypeScript",
        "JavaScript",
        "C",
        "C#",
        "SQL",
        "R",
      ],
    },
    {
      group: "Frameworks",
      items: [
        "React",
        "Next.js",
        "Redux",
        "Tailwind CSS",
        "Spring Boot",
        "Flask",
        ".NET",
        "Razor",
        "Pandas",
        "NumPy",
      ],
    },
    {
      group: "Cloud & infrastructure",
      items: [
        "AWS",
        "IBM Cloud",
        "Docker",
        "Kubernetes",
        "Rancher",
        "Linux",
        "MySQL",
        "Cosmos DB",
        "Firebase",
        "Milvus",
      ],
    },
    {
      group: "Testing & tools",
      items: [
        "Jest",
        "Vitest",
        "React Testing Library",
        "Enzyme",
        "Git",
        "GitHub Actions",
        "Maven",
        "Postman",
        "Swagger",
        "Bash",
        "Cursor",
        "Claude Code",
        "MCP",
      ],
    },
  ],

  // `kind` drives the filter on the Projects page
  // `myPart` (optional) says what I did on a team project
  // `status` (optional) shows a note, e.g. for projects no longer maintained
  projects: [
    {
      id: "number-tag",
      title: "Number Tag",
      kind: "Personal",
      when: "In progress",
      image: "Images/number-tag.jpg",
      featured: true,
      blurb: "Read their number before they read yours.",
      status:
        "I'm working on this one right now, so expect it to change. The first load can take a minute while the server wakes up.",
      description:
        "A 3D multiplayer tag game that runs in the browser. Everyone has a 4-digit number over their head: write someone's down in the right order and they're out. Up to 10 players on three maps, with bots to fill the empty places. WebSockets keep everyone in sync. The server decides every move, so nobody can peek at a number they shouldn't see. You'll need a keyboard and mouse.",
      tags: ["TypeScript", "Three.js", "WebSockets", "Node.js", "Vite"],
      links: [
        {
          label: "Play the game",
          url: "https://number-tag.onrender.com/r/XATGB",
        },
      ],
    },
    {
      id: "llm-pricing",
      title: "LLM API pricing",
      kind: "University",
      when: "2026, MSc Data Visualisation",
      image: "Images/llm-pricing.jpg",
      blurb: "What AI models cost, and who sells them cheapest.",
      description:
        "An interactive chart of 3,196 chat-model listings, tracked weekly from September 2023 to September 2026. More capable models cost more, but the seller matters too: the dearest listing of gpt-oss-120b is 27 times the price of the cheapest. Click any dot to compare sellers, or drag across the weeks to filter. Best on a laptop screen.",
      tags: ["Python", "Altair", "Vega-Lite", "Pandas"],
      links: [
        {
          label: "Explore the chart",
          url: "https://yzhuangintcd.github.io/Data-Visualisation-Assignment-3/",
        },
        {
          label: "View code on GitHub",
          url: "https://github.com/yzhuangintcd/Data-Visualisation-Assignment-3",
        },
      ],
    },
    {
      id: "intelliview",
      title: "Intelliview",
      kind: "Hackathon",
      when: "HackEurope 2026",
      image: "Images/pic7.jpg",
      blurb: "AI-powered interviews for hiring teams.",
      status:
        "No longer in development. The dashboard is still up, but some features have stopped working.",
      description:
        "A company sets out what a role needs (each quality marked critical, important or nice to have) along with its culture and values, then sends a candidate an interview link. An AI interviewer runs the conversation, and the answers land in a dashboard for the hiring team to review.",
      myPart:
        "I wrote the main interview logic, including how long it runs and what it asks. I also connected the Claude API and ElevenLabs, and set up the Vercel deployment.",
      tags: ["Claude API", "ElevenLabs", "Vercel", "Hackathon build"],
      links: [
        {
          label: "Open the dashboard",
          url: "https://intelliview-liard.vercel.app/",
        },
      ],
    },
    {
      id: "codecraft",
      title: "CodeCraft",
      kind: "University",
      when: "2024, with IBM",
      image: "Images/pic11.jpg",
      blurb: "Made by coders, for coders.",
      description:
        "A web app where developers can use several AI models to analyse, complete, generate and translate code. It was our second-year project with IBM, and it won the 2024 Software Engineering Industry Award.",
      myPart:
        "I worked mainly on the front end: the home page and its animations, and the code submission page, where you type code or drop in a file. I also connected sign-up and login to the backend.",
      status: "Demo retired. The code is still on GitHub.",
      tags: ["React", "Flask", "Industry project", "Award winner"],
      links: [
        {
          label: "View code on GitHub",
          url: "https://github.com/TCD-SWENG-Group-18-2024/CodeCraft",
        },
      ],
    },
    {
      id: "toast-project",
      title: "Toast industry project",
      kind: "University",
      when: "2025, with Toast",
      image: "Images/pic3.jpg",
      blurb: "Coordinating a 7-person team for a real client.",
      description:
        "A 12-week build for Toast where I ran sprint planning, reviewed 20+ pull requests and wrote the client handover docs. We delivered the full planned scope and placed in the top 10 for the Software Engineering Industry Award.",
      tags: ["Industry project", "Top 10"],
      links: [],
    },
    {
      id: "weather",
      title: "Weather app",
      kind: "Personal",
      when: "Side project",
      image: "Images/pic8.jpg",
      blurb: "Check the forecast for any city.",
      description:
        "A small weather app built with plain HTML, CSS and JavaScript. Type a city, get the forecast.",
      tags: ["JavaScript", "APIs"],
      links: [
        {
          label: "Open the app",
          url: "https://yzhuangintcd.github.io/yzhuangintcd.github-weatherapp.io/",
        },
      ],
    },
    {
      id: "website",
      title: "This website",
      kind: "Personal",
      when: "Always in progress",
      image: null,
      blurb: "Home of Yuchen, and of Theo.",
      description:
        "Hand-written HTML, CSS and JavaScript with no framework, deployed to GitHub Pages with GitHub Actions. Theo is drawn pixel by pixel on a canvas from a 31 × 38 text grid.",
      tags: ["HTML", "CSS", "JavaScript", "GitHub Actions"],
      links: [
        {
          label: "View code on GitHub",
          url: "https://github.com/yzhuangintcd/yzhuangintcd.github.io",
        },
      ],
    },
  ],
};
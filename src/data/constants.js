import piggame from "./PigGame.png"
import mtbs from "./MTBS.png"
import Eweb from "./ECweb.png"
import blogApp from "./BlogApp.png"
import covidTracker from "./CovidTracker.png"
import lcsFinder from "./LCSfinder.png"
import guessGame from "./GuessGame.png"
import aiGame from "./SentimentSong.png"
import toDoList from "./ToDoList.png"
import indexing from "./Indexingforspatialdata.png"
import image from "./imageanaylysis.png"
import bank from "./BankConc.png"

export const Bio = {
    name: "Krutik Gevariya",
    description:
      "I'm based in Toronto and build LLM features and the platforms under them, from the design doc to the production release. Most recently I led a development team on J360x, a customer feedback platform used by 20+ organizations.",
    title: "Senior software developer and technical lead",
    proof: ["25% lower p95 latency", "18% lower LLM spend", "30% fewer failed releases"],
    availability: "Open to senior or intermediate roles in software development, full-stack or AI engineering.",
    github: "https://github.com/krutik2377",
    resume:
      "https://drive.google.com/file/d/1AZ_ENLqrowOL8ZUkgwCW4eaGXqMzccp4/view?usp=sharing",
    linkedin: "https://www.linkedin.com/in/kg2377",
    email: "krutikgevariya7723@gmail.com",
    phone: "(438) 304-1034",
  };

  /** Work repositories stay out of the public list. */
  export const githubHiddenRepoPatterns = [/j360x/i, /dfsa/i];

  export const navSections = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "playground", label: "Demo" },
    { id: "publications", label: "Writing" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "github", label: "GitHub" },
    { id: "contact", label: "Contact" },
  ];

  export const agentWorkflowSteps = [
    {
      id: 0,
      name: "User Query",
      vocPipeline: true,
      description:
        "Customer feedback enters the platform through web UI, API, or batch ingestion. In this demo, it is the text in the classifier.",
      tech: ["REST API", "WebSockets", "VoC Ingestion"],
    },
    {
      id: 1,
      name: "Router Agent",
      vocPipeline: true,
      description:
        "Classifies intent (VoC feedback, document query, or report request), assigns priority, and hands off to the orchestration layer with the right agent crew.",
      tech: ["LLM", "Intent Classification", "Priority Routing"],
    },
    {
      id: 2,
      name: "Orchestration",
      vocPipeline: true,
      description:
        "The Azure AI Foundry orchestration layer coordinates the agents: who does what, the handoffs, shared state in Redis, and retries.",
      tech: ["Azure AI Foundry", "Redis", "Task Orchestration", "Agent Handoffs"],
    },
    {
      id: 3,
      name: "Insight Agent",
      vocPipeline: true,
      vocClassifierStep: true,
      description:
        "Scores sentiment, finds themes and suggests an action. The classifier on the other tab does this step.",
      tech: ["NLP", "Sentiment Analysis", "Theme Detection", "VoC Analytics"],
    },
    {
      id: 4,
      name: "Document Agent",
      vocPipeline: false,
      description:
        "Handles requests that need documents. It reads PDFs and grounds the answer with RAG. Plain feedback skips this step.",
      tech: ["Document Intelligence", "RAG", "PostgreSQL"],
    },
    {
      id: 5,
      name: "Report Agent",
      vocPipeline: true,
      description:
        "Takes insight outputs (sentiment, themes, suggested action) and compiles executive summaries, dashboards, and automated reports for stakeholders.",
      tech: ["GPT", "PDF Generation", "Redis Cache"],
    },
  ];

  export const pipelineStages = [
    {
      name: "Issue",
      title: "A GitHub issue starts the run",
      text: "The system picks up an issue and carries it through development, QA and evaluation. On the product side, I wrote design docs that aligned product and QA, and shipped Action Center, Findings Engine, Recommendations and Personas.",
      metric: "20+",
      metricLabel: "organizations using what we shipped",
    },
    {
      name: "Development",
      title: "Agents write the change",
      text: "An agent takes the issue into development. In my own backend work, I refactored routes into service layers and built Node.js and Python WebSocket pipelines for 9+ feedback sources.",
      metric: "25%",
      metricLabel: "lower p95 API latency, from my own backend work",
    },
    {
      name: "QA",
      title: "Verifier checks run",
      text: "For our releases, I initiated GitHub Actions release gates, rollback automation and a 31-spec Playwright end-to-end suite.",
      metric: "30%",
      metricLabel: "fewer failed releases, with the gates I set up",
    },
    {
      name: "Evaluation",
      title: "The result is scored",
      text: "I migrated AI orchestration from CrewAI to Azure AI Foundry, with embedding pipelines, privacy guardrails and cost controls.",
      metric: "18%",
      metricLabel: "lower LLM spend, after the Azure AI Foundry move",
    },
    {
      name: "Your approval",
      title: "A person signs off",
      text: "I was 1 of 2 authorized production deployers. I set the team's release and security standards and managed Azure infrastructure with Terraform.",
      metric: "20%",
      metricLabel: "faster incident recovery",
    },
    {
      name: "PR review",
      title: "The change goes to PR review",
      text: "Approved work moves on to a pull request, where the team reviews it.",
      metric: "31",
      metricLabel: "Playwright specs in the suite",
    },
  ];

  export const results = [
    { label: "p95 API latency", before: 100, after: 75 },
    { label: "Failed releases", before: 100, after: 70 },
    { label: "LLM spend", before: 100, after: 82 },
    { label: "Ingestion job failures", before: 100, after: 65 },
    { label: "Reporting turnaround", before: 48, after: 4, unit: "hours" },
  ];

  export const publications = [
    {
      id: 0,
      title: "Architecting Large-scale System Design: Harnessing CQRS and Materialized Views for High Performance",
      date: "2024",
      platform: "Medium",
      url: "https://medium.com/@gevariyakrutik2377/architecting-large-scale-system-design-harnessing-cqrs-and-materialized-views-for-high-performance-1d5992d5e7f2",
      desc: "How CQRS and materialized views let writes and reads scale separately.",
    },
    {
      id: 1,
      title: "Agentic Programming: A Head Start to Building the Future of Intelligent Systems",
      date: "2025",
      isLatest: true,
      platform: "Medium",
      url: "https://medium.com/@gevariyakrutik2377/agentic-programming-a-head-start-to-building-the-future-of-intelligent-systems-f0d7d5469eff",
      desc: "An introduction to software that plans, adapts and acts on its own.",
    },
  ];
  
  export const skills = [
    { title: "Programming Languages", skills: ["TypeScript", "JavaScript", "Python", "Java", "SQL"] },
    { title: "AI Engineering", skills: ["LLMs", "Multi-Agent Orchestration", "RAG", "Embeddings", "Prompt Engineering", "OpenAI", "Azure AI Foundry", "CrewAI"] },
    { title: "Frontend", skills: ["React", "Vite", "Material UI", "Tailwind CSS", "Redux Toolkit"] },
    { title: "Backend", skills: ["Node.js", "Express.js", "Spring Boot", "Flask", "REST APIs", "WebSockets", "Socket.IO"] },
    { title: "Architecture", skills: ["Multi-Tenant SaaS", "Service-Oriented Architecture", "Event-Driven Architecture", "API Design", "Agile/Scrum"] },
    { title: "Databases & ORMs", skills: ["PostgreSQL", "MongoDB", "Redis", "SQLAlchemy", "Sequelize"] },
    { title: "Cloud & DevOps", skills: ["Azure", "AWS", "Terraform", "Bicep", "Docker", "Kubernetes", "GitHub Actions", "CI/CD"] },
    { title: "Security & Testing", skills: ["JWT", "OIDC", "MFA", "OWASP", "OpenTelemetry", "Playwright", "Vitest", "pytest", "E2E Testing"] },
  ];

  export const experiences = [
    {
      id: 0,
      role: "Lead Software Developer",
      company: "DFSA Inc. / J360x — London, ON (Remote)",
      date: "Feb 2026 – Dec 2026",
      desc: "• Led a development team through code reviews and wrote design docs that aligned product and QA, shipping Action Center, Findings Engine, Recommendations, and Personas to 20+ organizations. • Refactored backend routes into service layers and built Node.js/Python WebSocket pipelines for 9+ feedback sources, cutting p95 API latency by 25%. • Designed a multi-agent AI SDLC system that takes GitHub issues through development, QA, and evaluation, with verifier checks and human approval before PR review. • Migrated AI orchestration from CrewAI to Azure AI Foundry with embedding pipelines, privacy guardrails, and cost controls, cutting LLM spend by 18%. • Initiated GitHub Actions release gates, rollback automation, and a 31-spec Playwright E2E suite, reducing failed releases by 30%. • Set the release and security standards the team followed as 1 of 2 authorized production deployers, managing Azure infrastructure with Terraform and speeding up incident recovery by 20%.",
    },
    {
      id: 1,
      role: "Software Developer",
      company: "DFSA Inc. / J360x — Montreal, QC (Remote)",
      date: "Aug 2024 – Jan 2026",
      desc: "• Engineered 5 reusable platform components (mapping-rules engine, composite metrics, Redis job orchestration, SQLAlchemy models, multi-tenant schemas) for 6-hour ingestion cycles with 35% fewer job failures. • Developed Python semantic-classification pipelines with OpenAI and PostgreSQL to tag feedback automatically, saving 6 hours/week. • Proposed and shipped self-service tooling for AI routing, source mappings, and business rules after routine edits backed up engineering queues, moving 40% of them out. • Automated NPS and CSAT reporting pipelines feeding enterprise Voice-of-Customer dashboards, cutting reporting turnaround from 2 days to under 4 hours.",
    },
    {
      id: 2,
      role: "Software Developer",
      company: "Oxagile — Montreal, QC (Remote)",
      date: "May 2023 – Apr 2024",
      desc: "• Delivered full-stack React, TypeScript, Spring Boot, and Node.js features backed by PostgreSQL and REST/SOAP integrations, sustaining 95% on-time sprint delivery. • Operated containerized Docker and Kubernetes workloads on Azure and AWS (EC2, S3), using automated checks and debugging to cut incident resolution time by 20%.",
    },
    {
      id: 3,
      role: "Software Developer Intern",
      company: "Oxagile — Montreal, QC (Remote)",
      date: "Jan 2023 – Apr 2023",
      desc: "• Created responsive React UI modules and backend API handlers, resolving 15+ defects and speeding up routine UI delivery by 15%.",
    },
  ];
  


  export const projects = [
    {
      id: 12,
      featured: true,
      title: "Social media platform",
      date: "Jan 2023 – Apr 2023",
      description:
        "A real-time social platform with messaging over WebSockets, a REST API and PostgreSQL. Data retrieval latency dropped by 35%. The API is tested with JUnit and deployed to Azure on Kubernetes.",
      image: null,
      tags: ["Java", "Spring Boot", "PostgreSQL", "WebSockets", "Azure", "Kubernetes"],
      category: "full-stack",
      github: null,
    },
    {
      id: 13,
      featured: true,
      title: "Recipe app",
      date: "Sep 2023 – Dec 2023",
      description:
        "A recipe-sharing platform split into microservices, using Azure cloud storage. Retrieval time dropped by 25%. Deployed with Docker and Kubernetes, tested with JUnit.",
      image: null,
      tags: ["Java", "Spring Boot", "Microservices", "Docker", "Kubernetes", "Azure"],
      category: "full-stack",
      github: null,
    },
    {
      id: 9,
      featured: true,
      title: "Movie ticket booking system",
      date: "Feb 2023 – Apr 2023",
      description:
        "A command-line booking system that keeps answering when one of its three servers fails. It compares the servers' responses to catch wrong ones, and uses multicast with total ordering to keep messages consistent. Clients connect through CORBA; the servers talk over UDP.",
      image:
        mtbs,
      tags: [
        "Java",
        "CORBA",
        "UDP",
      ],
      category: "web app",
      github: "https://github.com/krutik2377/DSD_Project_CORBA",
      member: [
        {
          name: "Naren Zadafiya",
          linkedin: "https://www.linkedin.com/in/naren-zadafiya-23768b210/?originalSubdomain=in",
          github: "https://github.com/zadfiya",
        },
        {
          name: "Shivam Patel",
          linkedin: "https://www.linkedin.com/in/shivampatel0304/",
          github: "https://github.com/shivampatel304",
        },
        {
          name: "Nayan Sorathiya",
          linkedin: "https://www.linkedin.com/in/nayankumar-sorathiya-367916143/?originalSubdomain=in",
          github: "https://github.com/nayansorarhiya",
        },
      ],
    },
    {
      id: 0,
      title: "E-commerce website",
      date: "Apr 2023 – May 2023",
      description:
        "An online store built on the MERN stack.",
      image:
        Eweb,
      tags: ["React", "MongoDB", "Node.js", "Express"],
      category: "web app",
      github: "https://github.com/krutik2377/An-Ecommerce-Website",
    },
    {
      id: 1,
      title: "Blogging application",
      date: "Oct 2022 – Dec 2022",
      description:
        "A blog backend in Spring Boot with JWT sign-in, Hibernate and MySQL, documented in Swagger and hosted on AWS.",
      image:
        blogApp,
      tags: [
        "Spring Boot",
        "JWT",
        "Postman",
        "Hibernate",
        "MySQL",
        "AWS",
      ],
      category: "web app",
      github: "https://github.com/krutik2377/Blooging-Application",
    },
    {
      id: 2,
      title: "Covid-19 tracker",
      date: "Sep 2022 – Dec 2022",
      description:
        "A web app that reads JSON data, stores it in a local database and answers parameterized queries. The work also covered design patterns, refactoring, testing and an architecture document.",
      image:
        covidTracker,
      tags: ["Java", "Servlet", "MySQL", "JSP", "JDBC", "JUnit"],
      category: "web app",
      github: "https://github.com/krutik2377/A-Covid-19-Tracker",
      member: [
        {
          name: "Shivam Patel",
          linkedin: "https://www.linkedin.com/in/shivampatel0304/",
          github: "https://github.com/shivampatel304",
        },
      ],
    },
    {
      id: 3,
      archive: true,
      title: "Pig game",
      date: "Aug 2023 – Sep 2023",
      description:
        "A dice game in plain JavaScript, using DOM manipulation and events.",
      image:
        piggame,
      tags: ["HTML","JavaScript","CSS"],
      category: "web app",
      github: "https://github.com/krutik2377/Pig_Game",
    },
    {
      id: 10,
      title: "Regex-based LCS finder",
      date: "May 2023 – Jul 2023",
      description:
        "Matches dictionary words against a regular expression, using a pattern matcher I wrote without a library, then finds the longest common subsequence of the first three matches in alphabetical order.",
      image:
        lcsFinder,
      tags: ["Java","Regex Pattern Matcher"],
      category: "web app",
      github: "https://github.com/krutik2377/RegexBased-LCS-Finder",
    },
    {
      id: 4,
      archive: true,
      title: "Guess my number",
      date: "Sep 2023",
      description:
        "A number-guessing game with scoring, in plain JavaScript.",
      image:
        guessGame,
      tags: ["JavaScript", "HTML", "CSS"],
      category: "web app",
      github: "https://github.com/krutik2377/GuessMyNumberGame",
    },
    {
      id: 5,
      featured: true,
      title: "Sentiment-based song recommendations",
      date: "Jun 2021 – Jul 2021",
      description:
        "Chats with you, works out the mood of the conversation with NLTK, and recommends songs to match.",
      image:
       aiGame,
      tags: ["Python", "NLTK","File System"],
      category: "Artificial Intelligence",
      github: "https://github.com/krutik2377/Sentiment-Based-Song-Recommendation-System",
    },
    {
      id: 6,
      archive: true,
      title: "To-do list",
      date: "Jan 2021",
      description:
        "A daily task list in HTML, CSS and JavaScript.",
      image:
       toDoList,
      tags: ["HTML", "CSS", "JavaScript"],
      category: "web app",
      github: "https://github.com/krutik2377/To-Do-List",
    },
    {
      id: 7,
      title: "3D spatial index",
      date: "Jan 2023 – Apr 2023",
      description:
        "An index over 10 million points in 3D space. It answers two kinds of query: every point inside a given box, and the nearest neighbours of a given point.",
      image:
        indexing,
      tags: ["Java", "Database Design" , "Problem solving"],
      category: "web app",
      github: "https://github.com/krutik2377/Indexing-Framework-for-3D-Spatial-Data.git",
      member: [
        {
          name: "Shivam Patel",
          linkedin: "https://www.linkedin.com/in/shivampatel0304/",
          github: "https://github.com/shivampatel304",
        },
      ],
    },
    {
      id: 8,
      title: "BankConc",
      date: "May 2023 – Aug 2023",
      description:
        "A banking application in Erlang, using concurrency and parallel programming.",
      image:
        bank,
      tags: ["Erlang", "Concurrency", "Parallel Programming"],
      category: "web app",
      github: "https://github.com/krutik2377/BankConc--A-Banking-Application.git",
    },
    {
      id: 11,
      featured: true,
      title: "Fairness in facial image analysis",
      date: "Sep 2023 – Dec 2023",
      description:
        "A PyTorch CNN for facial image analysis, evaluated with k-fold validation and checked for bias by age, race and gender.",
      image:
        image,
      tags: ["Machine Learning", "CNN", "Bias Detection and Mitigation" , "Ethical AI"],
      category: "Artificial Intelligence",
      github: null,
      member: [
        {
          name: "Shivam Patel",
          linkedin: "https://www.linkedin.com/in/shivampatel0304/",
          github: "https://github.com/shivampatel304",
        },
        {
          name: "Nayan Sorathiya",
          linkedin: "https://www.linkedin.com/in/nayankumar-sorathiya-367916143/?originalSubdomain=in",
          github: "https://github.com/nayansorarhiya",
        },
      ],
    },
  ];

  export const education = [
    {
      id: 0,
      school: "Concordia University, Montreal, Canada",
      date: "Sep 2022 – Apr 2024",
      degree: "Master's in Applied Computer Science",
    },
    {
      id: 1,
      school: "A.D. Patel Institute of Technology, Gujarat, India",
      date: "Jul 2018 – Jun 2022",
      degree: "Bachelor's in Computer Engineering",
    },
  ];

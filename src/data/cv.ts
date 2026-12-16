import profileData from './profile.json';

export type Locale = 'en' | 'ro';
export const profile = profileData;

type SkillGroup = { label: string; items: string[] };

type CareerEntry = {
  id: string;
  company: string;
  title: string;
  period: string;
  context: string;
  summary: string;
  bullets: string[];
  stack: string[];
  emphasis?: { summary?: string[]; bullets?: string[][] };
};

type CV = {
  intro: { title: string; summary: string; emphasis: string[]; focus: string[] };
  experience: CareerEntry[];
  skills: SkillGroup[];
  education: { institution: string; degree: string; period: string }[];
  courses: string[];
};

const en: CV = {
  intro: {
    title: 'Senior Software Engineer | Full Stack · C#/.NET, Angular & Azure',
    summary:
      'Senior Software Engineer with full-stack and backend experience across C#/.NET, Angular, Azure, and microservices. Builds and integrates APIs, implements authentication and authorization, and owns features from requirements through testing, CI/CD, and release.',
    emphasis: ['C#/.NET, Angular, Azure, and microservices'],
    focus: [
      'Full-stack application development',
      'C#/.NET APIs and Angular',
      'Azure integration, testing and delivery',
    ],
  },
  experience: [
    {
      id: 'brtechs',
      company: 'BRTechs.RO SRL',
      title: 'Senior Software Engineer',
      period: 'Jun 2022 - Present',
      context: 'Self-employed · Măgurele, Prahova, Romania',
      summary:
        'Built and maintained C#/.NET and Angular applications for client projects, including Collabera Digital and X Decentrum. Clarified requirements and edge cases before implementation to deliver features across the stack.',
      emphasis: {
        summary: ['C#/.NET and Angular'],
        bullets: [['.NET APIs'], ['Angular components and forms']],
      },
      bullets: [
        'Built .NET APIs with input validation, clear error handling, and backward-compatible contracts.',
        'Delivered Angular components and forms integrated with backend services, including validation and error states.',
        'Diagnosed production issues across UI, API, and data layers; added regression tests.',
        'Refactored complex logic while preserving existing behavior.',
        'Used AI assistants for scoped implementation, debugging, and testing; reviewed their changes.',
      ],
      stack: ['C#', '.NET', 'Angular', 'APIs', 'Testing', 'Codex', 'Claude'],
    },
    {
      id: 'x-decentrum',
      company: 'X Decentrum',
      title: 'Senior Software Engineer',
      period: 'Sep 2025 - Dec 2026',
      context: 'Client project through BRTechs · Romania',
      summary:
        'As sole engineer, built a gaming platform from scratch across C#/.NET microservices, Angular, smart contracts, and Azure. Owned service boundaries, API contracts, authentication, deployments, and cross-service consistency.',
      emphasis: {
        summary: ['C#/.NET microservices'],
        bullets: [[], [], [], ['service boundaries'], ['API contracts'], [], [], []],
      },
      bullets: [
        'Designed database schemas and migrations; optimized slow queries.',
        'Implemented authentication and authorization.',
        'Added unit, integration, and regression tests for business rules and provider workflows.',
        'Applied domain-driven design, Clean Architecture, and SOLID to define service boundaries and structure business logic; recorded trade-offs in ADRs.',
        'Designed API contracts and reusable provider libraries to orchestrate cross-service workflows and connect on-chain operations to product features.',
        'Handled partial failures to preserve cross-service state.',
        'Traced logs to diagnose integration and performance issues.',
        'Compared Azure hosting options by cost and maintenance, then configured infrastructure and automated build, test, and deployment pipelines.',
      ],
      stack: ['C#', '.NET', 'Angular', 'Azure', 'Microservices', 'CI/CD', 'Smart contracts'],
    },
    {
      id: 'collabera',
      company: 'Collabera Digital',
      title: 'Full Stack Engineer',
      period: 'Jan 2023 - Jul 2023',
      context: 'Client project through BRTechs · Remote',
      summary:
        'Contributed to a microservices-based platform by delivering .NET backend features, Angular frontend components, and CI/CD pipelines for containerized services.',
      emphasis: { summary: ['.NET backend features', 'Angular frontend components'] },
      bullets: [
        'Contributed to service boundaries and API communication.',
        'Connected user-facing workflows with backend services.',
      ],
      stack: ['.NET', 'Angular', 'APIs', 'CI/CD', 'Containers'],
    },
    {
      id: 'heimdal',
      company: 'Heimdal Security',
      title: 'Mid-Level Full Stack Developer',
      period: 'Jan 2020 - Jun 2022',
      context: 'Brașov, Romania',
      summary:
        'Delivered cross-platform client and backend work across macOS and Windows, including device management and authentication flows.',
      emphasis: { bullets: [['macOS remote administration module'], ['Microsoft Identity and Azure']] },
      bullets: [
        'Built a macOS remote administration module that extended device management within the security platform.',
        'Implemented authentication flows using Microsoft Identity and Azure across the client application and backend services.',
        'Redesigned the Windows client, improving usability and performance.',
        'Investigated and fixed issues across client and backend.',
      ],
      stack: ['macOS', 'Windows', 'Microsoft Identity', 'Azure'],
    },
    {
      id: 'saipem',
      company: 'Saipem',
      title: 'Junior Software Engineer',
      period: 'Sep 2017 - Oct 2019',
      context: 'Industrial software',
      summary:
        'Worked on industrial software, sensor data acquisition, diagnostics, and fault tracing for welding systems on pipelaying vessels.',
      emphasis: { summary: ['sensor data acquisition'] },
      bullets: [
        'Developed C#, C++, and PLC software for vessel welding equipment.',
        'Built sensor data acquisition for real-time monitoring and later analysis.',
        'Created WPF and WinForms diagnostic tools for engineers and operators.',
        'Traced software and hardware faults using application logs and SQL Server data.',
      ],
      stack: ['C#', 'C++', 'PLC', 'WPF', 'WinForms', 'SQL Server'],
    },
    {
      id: 'dotservice',
      company: 'DOTSERVICE SRL',
      title: 'Junior Software Engineer',
      period: 'Jan 2017 - Jul 2017',
      context: 'Ploiești, Romania',
      summary: '',
      bullets: [
        'Built an internal invoicing application with PHP and MySQL.',
        'Maintained ATM and POS systems and resolved technical issues.',
      ],
      stack: ['PHP', 'MySQL', 'ATM / POS'],
    },
  ],
  skills: [
    { label: 'Core stack', items: ['C#', '.NET', '.NET Core', 'Angular', 'TypeScript', 'SQL'] },
    {
      label: 'APIs and architecture',
      items: ['Microservices', 'REST APIs', 'API contracts', 'Authentication and authorization'],
    },
    { label: 'Cloud and DevOps', items: ['Azure', 'CI/CD', 'Containerization'] },
    {
      label: 'Delivery and quality',
      items: ['Automated testing', 'Frontend/backend integration', 'Full-stack delivery'],
    },
  ],
  education: [
    {
      institution: 'Petroleum-Gas University of Ploiești',
      degree: "Bachelor's degree, Computer Science",
      period: '2013 - 2016',
    },
  ],
  courses: ['.NET - Angular - CI/CD - DevOps (Cognixia)', 'Advanced C# Course (New Horizons)'],
};

const ro: CV = {
  intro: {
    title: 'Senior Software Engineer | Full Stack · C#/.NET, Angular și Azure',
    summary:
      'Senior Software Engineer cu experiență full-stack și backend în C#/.NET, Angular, Azure și microservicii. Dezvolt și integrez API-uri, implementez autentificare și autorizare și livrez funcționalități de la cerințe până la testare, CI/CD și livrare.',
    emphasis: ['C#/.NET, Angular, Azure și microservicii'],
    focus: ['Dezvoltare Full Stack', 'API-uri C#/.NET și Angular', 'Integrare, testare și livrare în Azure'],
  },
  experience: [
    {
      id: 'brtechs',
      company: 'BRTechs.RO SRL',
      title: 'Senior Software Engineer',
      period: 'Iun 2022 - Prezent',
      context: 'Activitate independentă · Măgurele, Prahova',
      summary:
        'Am construit și întreținut aplicații C#/.NET și Angular pentru proiecte de client, inclusiv Collabera Digital și X Decentrum. Am clarificat cerințele și cazurile limită înainte de implementare și am livrat funcționalități pe tot stack-ul.',
      emphasis: {
        summary: ['C#/.NET și Angular'],
        bullets: [['API-uri .NET'], ['componente și formulare Angular']],
      },
      bullets: [
        'Am construit API-uri .NET cu validarea intrărilor, tratarea clară a erorilor și contracte compatibile cu clienții existenți.',
        'Am livrat componente și formulare Angular integrate cu servicii backend, cu stări de validare și erori.',
        'Am diagnosticat probleme de producție la nivel de UI, API și date și am adăugat teste de regresie.',
        'Am refactorizat logica păstrând comportamentul existent.',
        'Am folosit asistenți AI pentru implementare, depanare și testare; le-am verificat modificările.',
      ],
      stack: ['C#', '.NET', 'Angular', 'API-uri', 'Testare', 'Codex', 'Claude'],
    },
    {
      id: 'x-decentrum',
      company: 'X Decentrum',
      title: 'Senior Software Engineer',
      period: 'Sep 2025 - Dec 2026',
      context: 'Proiect client prin BRTechs · România',
      summary:
        'Ca unic inginer, am construit de la zero o platformă de gaming cu microservicii C#/.NET, Angular, smart contracts și Azure. Am gestionat delimitarea serviciilor, contractele API, autentificarea, livrările și coerența între servicii.',
      emphasis: {
        summary: ['microservicii C#/.NET'],
        bullets: [[], [], [], ['delimitarea serviciilor'], ['contracte API', 'fluxuri între servicii']],
      },
      bullets: [
        'Am proiectat scheme și migrări de baze de date și am optimizat interogări lente.',
        'Am implementat autentificarea și autorizarea.',
        'Am adăugat teste unitare, de integrare și regresie pentru regulile de business și fluxurile providerilor.',
        'Am aplicat Domain-Driven Design, Clean Architecture și principiile SOLID pentru delimitarea serviciilor și structurarea logicii; am documentat compromisurile în ADR-uri.',
        'Am definit contracte API și biblioteci reutilizabile pentru a orchestra fluxuri între servicii și conecta operațiuni on-chain la funcționalități.',
        'Am gestionat erorile parțiale pentru a păstra coerența stării.',
        'Am urmărit logurile pentru a identifica probleme de integrare și performanță.',
        'Am comparat găzduirea Azure după cost și mentenanță, configurat infrastructura și automatizat compilarea, testarea și livrările.',
      ],
      stack: ['C#', '.NET', 'Angular', 'Azure', 'Microservicii', 'CI/CD', 'Smart contracts'],
    },
    {
      id: 'collabera',
      company: 'Collabera Digital',
      title: 'Full Stack Engineer',
      period: 'Ian 2023 - Iul 2023',
      context: 'Proiect client prin BRTechs · Remote',
      summary:
        'Am contribuit la o platformă bazată pe microservicii prin dezvoltarea funcționalităților backend în .NET și a componentelor frontend în Angular, precum și configurarea pipeline-urilor CI/CD pentru servicii containerizate.',
      emphasis: { summary: ['funcționalităților backend în .NET', 'componentelor frontend în Angular'] },
      bullets: [
        'Am contribuit la definirea serviciilor și comunicării prin API-uri.',
        'Am conectat fluxurile din interfață la serviciile backend.',
      ],
      stack: ['.NET', 'Angular', 'API-uri', 'CI/CD', 'Containere'],
    },
    {
      id: 'heimdal',
      company: 'Heimdal Security',
      title: 'Mid-Level Full Stack Developer',
      period: 'Ian 2020 - Iun 2022',
      context: 'Brașov, România',
      summary:
        'Am livrat funcționalități pentru client și backend pe macOS și Windows, inclusiv administrarea dispozitivelor și fluxuri de autentificare.',
      emphasis: {
        bullets: [['modul de administrare la distanță pentru macOS'], ['Microsoft Identity și Azure']],
      },
      bullets: [
        'Am construit un modul de administrare la distanță pentru macOS, care a extins gestionarea dispozitivelor în platforma de securitate.',
        'Am implementat autentificare prin Microsoft Identity și Azure în aplicația client și serviciile backend.',
        'Am reproiectat clientul Windows, îmbunătățind utilizarea și performanța.',
        'Am investigat și remediat probleme în aplicația client și backend.',
      ],
      stack: ['macOS', 'Windows', 'Microsoft Identity', 'Azure'],
    },
    {
      id: 'saipem',
      company: 'Saipem',
      title: 'Junior Software Engineer',
      period: 'Sep 2017 - Oct 2019',
      context: 'Software industrial',
      summary:
        'Am lucrat la software industrial, achiziția de date, diagnostic și identificarea defecțiunilor pentru echipamente de sudură de pe nave de instalare a conductelor.',
      emphasis: {
        bullets: [[], ['componente de achiziție a datelor de la senzori'], ['instrumente de diagnostic']],
      },
      bullets: [
        'Am dezvoltat software în C#, C++ și limbaje PLC pentru echipamente de sudură de pe nave.',
        'Am construit componente de achiziție a datelor de la senzori, pentru monitorizare și analiză.',
        'Am creat instrumente de diagnostic în WPF și WinForms.',
        'Am identificat defecțiuni hardware și software folosind loguri și date SQL Server.',
      ],
      stack: ['C#', 'C++', 'PLC', 'WPF', 'WinForms', 'SQL Server'],
    },
    {
      id: 'dotservice',
      company: 'DOTSERVICE SRL',
      title: 'Junior Software Engineer',
      period: 'Ian 2017 - Iul 2017',
      context: 'Ploiești, România',
      summary: '',
      bullets: [
        'Am dezvoltat o aplicație internă de facturare în PHP și MySQL.',
        'Am oferit mentenanță și am remediat probleme la sisteme ATM și POS.',
      ],
      stack: ['PHP', 'MySQL', 'ATM / POS'],
    },
  ],
  skills: [
    { label: 'Stack principal', items: ['C#', '.NET', '.NET Core', 'Angular', 'TypeScript', 'SQL'] },
    {
      label: 'API-uri și arhitectură',
      items: ['Microservicii', 'API-uri REST', 'Contracte API', 'Autentificare și autorizare'],
    },
    { label: 'Cloud și DevOps', items: ['Azure', 'CI/CD', 'Containerizare'] },
    {
      label: 'Livrare și calitate',
      items: ['Testare automatizată', 'Integrare frontend/backend', 'Livrare full stack'],
    },
  ],
  education: [
    {
      institution: 'Universitatea Petrol-Gaze din Ploiești',
      degree: 'Licență, Informatică',
      period: '2013 - 2016',
    },
  ],
  courses: ['.NET - Angular - CI/CD - DevOps (Cognixia)', 'Advanced C# Course (New Horizons)'],
};

export const cv: Record<Locale, CV> = { en, ro };

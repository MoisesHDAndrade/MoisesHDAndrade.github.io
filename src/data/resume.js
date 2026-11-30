/**
 * Single source of truth for the resume.
 * Both the Standard view and the (future) Interactive mode read from here,
 * so updating this file updates the whole site.
 *
 * Dates use 'YYYY-MM'. `end: null` means "Present".
 */
export const resume = {
  profile: {
    name: 'Moisés Andrade',
    headline: 'Full-Stack Developer · Project Supervisor',
    email: 'lawliex@gmail.com',
    phone: '+64 27 467 0503',
    github: 'https://github.com/MoisesHDAndrade',
    // GitHub serves the profile picture at github.com/<user>.png
    avatar: 'https://github.com/MoisesHDAndrade.png?size=320',
    linkedin: null, // e.g. 'https://www.linkedin.com/in/your-profile'
    summary:
      'Full-Stack Developer and Project Supervisor with hands-on experience building web applications and leading site operations. Previously worked at Calyx as a Junior Software Engineer using NestJS, Vue.js, Node.js, Docker, MongoDB, and MySQL to troubleshoot and resolve platform bugs. Skilled in Python, Django, JavaScript, SQL, REST, GraphQL, and Kubernetes, with a practical, problem-solving mindset focused on process efficiency and reliability.',
  },

  projects: [
    {
      id: 'siteforce',
      name: 'SiteForce',
      tagline: 'Construction Field Management & Blueprint Measurement Platform',
      status: 'Active · Preparing for Launch',
      statusTone: 'success',
      description:
        'A platform born from day-to-day construction site needs, currently used in my own daily workflow and being prepared for commercial launch with interest from small businesses.',
      clientValue:
        'Cuts quoting and reporting hours, eliminates rework with pinpoint photo markers on plans, builds client trust via shareable interactive reports, and centralises H&S / QA compliance.',
      features: [
        'Linear and area measurements directly on floor plans and drawings',
        'Inspection reports with visual markings and pins on drawings',
        'Interactive online report sharing and PDF export',
        'Toolbox Talk creation and Quality Assurance (QA) workflows',
      ],
      tech: ['Django', 'Vue.js', 'JavaScript', 'Fabric.js', 'PDF'],
      screenshot: '/projects/siteforce.png',
      mobileScreenshot: '/projects/siteforce-mobile.png',
    },
    {
      id: 'novagenesis',
      name: 'NovaGenesis',
      tagline: 'Online Timesheet & Leave Management System',
      status: 'Discontinued · 70 Users',
      statusTone: 'secondary',
      description:
        'Web application built to simplify timesheet tracking and direct submission to employers, removing manual paperwork while keeping a clear record of worked hours and days/hours off. Reached 70 users before being discontinued.',
      clientValue:
        'Eliminates manual spreadsheets and payroll disputes by giving employers and workers one transparent record of hours worked, leave, and days off — validated by 70 active users.',
      features: [
        'Direct digital timesheet submission to employers',
        'Clear tracking of regular hours, days off, and leave',
        'Automated timesheet records replacing manual spreadsheets',
      ],
      tech: ['Django', 'Vue.js', 'JavaScript', 'PostgreSQL'],
      screenshot: '/projects/novagenesis.png',
      mobileScreenshot: '/projects/novagenesis-mobile.png',
    },
    {
      id: 'hypetv',
      name: 'HypeTV',
      tagline: 'Netflix-Style IPTV Media Catalog (Web & Mobile)',
      status: 'Personal Project · Local + Mobile Port',
      statusTone: 'primary',
      description:
        'Personal entertainment web app that turns an IPTV playlist into a modern streaming-style catalog, complete with cover art, cast details, ratings, and runtime metadata — plus a mobile version ported with Capacitor.',
      clientValue:
        'Turns raw, hard-to-browse IPTV data into an intuitive streaming UX and demonstrates delivering a unified web + Capacitor mobile experience from a single codebase.',
      features: [
        'Transforms raw IPTV playlists into a streaming-style catalog',
        'Manages posters, cast/actors, ratings, and runtime metadata',
        'Runs locally with a Node.js backend and includes a Capacitor mobile port',
      ],
      tech: ['Node.js', 'Vue.js', 'Capacitor', 'SQLite'],
      screenshot: '/projects/hypetv.png',
      mobileScreenshot: '/projects/hypetv-mobile.png',
    },
  ],

  experience: [
    {
      id: 'global-linings-supervisor',
      role: 'Project Supervisor',
      company: 'Global Linings',
      category: 'construction',
      start: '2024-04',
      end: null,
      highlights: [
        'Support the successful delivery of plastering projects by coordinating daily site activities, maintaining quality standards, and allocating labour, materials, and resources efficiently.',
        'Conduct regular Quality Assurance (QA) inspections and reports, monitor plasterboard installation and finishing standards, identify defects or non-conformances, and follow up on corrective actions.',
        'Run regular Health & Safety toolbox talks, promote safe working practices, and keep site teams aware of hazards, procedures, and project-specific requirements.',
        'Prepare and manage daywork reports for Site Manager approval, documenting additional works, labour requirements, site conditions, and variations.',
        'Coordinate site material logistics: deliveries, availability monitoring, and forward planning so materials are available when and where they are needed.',
        'Coordinate daily tasks and distribute work across installation teams, communicating priorities, monitoring progress, and resolving issues that may affect productivity or programme.',
        'Liaise with Site Managers, Supervisors, trades, and installation teams to resolve problems related to drawings, specifications, site conditions, sequencing, access, and trade coordination.',
      ],
    },
    {
      id: 'calyx-junior-dev',
      role: 'Junior Software Engineer',
      company: 'Calyx Eco Pty Ltd',
      category: 'software',
      start: '2025-12',
      end: '2026-06',
      highlights: [
        'Maintained, troubleshot, and improved an existing full-stack platform as part of a software development team, contributing across front-end and back-end components.',
        'Investigated, reproduced, diagnosed, and resolved defects using Vue.js and JavaScript on the front end and NestJS and Express on the back end — tracing issues to root cause, implementing fixes, and validating changes before deployment.',
        'Enhanced existing features based on bug reports, user feedback, and business requirements, improving platform stability, reliability, performance, and user experience.',
        'Troubleshot data and API issues across GraphQL and REST services involving MySQL and MongoDB databases.',
        'Used Docker for consistent local development environments and supported testing and troubleshooting in Kubernetes-managed staging environments.',
        'Participated in peer code reviews, incorporating feedback from senior developers to improve code quality, maintainability, and adherence to standards.',
        'Leveraged AI-assisted development tools to accelerate debugging and day-to-day development.',
      ],
      tech: [
        'Vue.js',
        'JavaScript',
        'NestJS',
        'Express',
        'GraphQL',
        'REST',
        'MySQL',
        'MongoDB',
        'Docker',
        'Kubernetes',
      ],
    },
    {
      id: 'global-linings-leading-hand',
      role: 'Leading Hand',
      company: 'Global Linings',
      category: 'construction',
      start: '2021-06',
      end: '2024-04',
      highlights: [
        'Coordinated and supported a small team of plastering installers, ensuring daily works were completed safely, efficiently, and to the required quality standards.',
        'Organised and distributed daily tasks, prioritising work according to project requirements, site conditions, programme deadlines, and resource availability.',
        'Provided day-to-day guidance and technical support, ensuring work followed drawings, specifications, manufacturer requirements, and company standards.',
        'Monitored progress and quality, identified issues early, and coordinated with Site Supervisors, Site Managers, and other trades to minimise delays and clashes.',
        'Assisted with material planning and logistics, ensuring the team had the materials, tools, access, and information needed.',
        'Contributed to project documentation: QA inspections and reports, site diaries, daywork reports, and timesheet and labour-hour checks.',
        'Supported Health & Safety by delivering toolbox talks, identifying hazards, and reinforcing safe working practices.',
        'Remained hands-on in plastering installation, troubleshooting problems and maintaining a high standard of workmanship.',
      ],
    },
  ],

  skills: [
    { group: 'Front-end', items: ['Vue.js', 'JavaScript', 'HTML5', 'CSS'] },
    { group: 'Back-end', items: ['Python', 'Django', 'Flask', 'Node.js', 'NestJS', 'Express'] },
    { group: 'APIs', items: ['REST', 'GraphQL'] },
    { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB'] },
    {
      group: 'DevOps & Tools',
      items: ['Docker', 'Kubernetes', 'Linux', 'Git', 'GitHub', 'DigitalOcean'],
    },
    {
      group: 'Leadership & Site',
      items: [
        'Team Leadership',
        'Project Management',
        'Project Reporting',
        'QA Inspections',
        'Health & Safety',
      ],
    },
  ],

  languages: ['English', 'Portuguese'],

  education: [
    {
      title: 'Graduation Certificate of Systems Development',
      institution: 'Universidade Paulista — Sorocaba',
      status: '',
      note: 'Two years of study completed towards a technical qualification in systems development.',
    },
  ],

  certifications: [
    { title: 'Learning Vue.js', issuer: 'LinkedIn', date: '2021-06' },
    { title: 'Test-Driven Development in Django', issuer: 'LinkedIn', date: '2021-08' },
    { title: 'Python for Android, iOS, Win, Linux and Mac', issuer: 'Udemy', date: '2021-08' },
    { title: 'Deploying Django Apps: Make Your Site Go Live', issuer: 'LinkedIn', date: '2021-09' },
    { title: 'Building RESTful Web APIs with Django', issuer: 'LinkedIn', date: '2021-09' },
    { title: 'Become a Django Developer', issuer: 'LinkedIn', date: '2021-09' },
  ],
}

export default resume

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
      'Full-Stack Developer and Project Supervisor with hands-on experience building web applications and leading site operations. Passionate about solving real-world problems through software, with a practical mindset focused on process efficiency, reliability, and continuous learning.',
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
      id: 'calyx-junior-dev',
      role: 'Junior Software Engineer',
      company: 'Calyx Eco Pty Ltd',
      employmentType: 'Contractor',
      category: 'software',
      start: '2025-12',
      end: '2026-06',
      highlights: [
        'Maintained, troubleshot, and improved an existing full-stack platform as part of a software development team, contributing across front-end and back-end components.',
        'Reviewed and triaged open bug and support tickets, checking and reproducing reported issues across the Vue.js front end and NestJS/Express back end and working on fixes or escalating findings to the team.',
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
        // 'Kubernetes',
      ],
    },
    {
      id: 'global-linings-supervisor',
      role: 'Project Supervisor',
      company: 'Global Linings',
      employmentType: 'Full-time Employee',
      category: 'construction',
      start: '2024-04',
      end: null,
      highlights: [
        'Identified operational bottlenecks in daily site workflows and built two full-stack web applications during this period: NovaGenesis (an online timesheet & leave management system that reached 70 users) and SiteForce (a field management & blueprint measurement platform used in daily operations and preparing for commercial launch).',
        'Support the successful delivery of plastering projects by coordinating daily site activities, maintaining quality standards, and allocating labour, materials, and resources efficiently.',
        'Conduct regular Quality Assurance (QA) inspections and reports, monitor plasterboard installation and finishing standards, identify defects or non-conformances, and follow up on corrective actions.',
        'Run regular Health & Safety toolbox talks, promote safe working practices, and keep site teams aware of hazards, procedures, and project-specific requirements.',
        'Prepare and manage daywork reports for Site Manager approval, documenting additional works, labour requirements, site conditions, and variations.',
        'Coordinate site material logistics: deliveries, availability monitoring, and forward planning so materials are available when and where they are needed.',
        'Coordinate daily tasks and distribute work across installation teams, communicating priorities, monitoring progress, and resolving issues that may affect productivity or programme.',
        'Liaise with Site Managers, Supervisors, trades, and installation teams to resolve problems related to drawings, specifications, site conditions, sequencing, access, and trade coordination.',
      ],
      tech: ['Django', 'Vue.js', 'JavaScript', 'PostgreSQL', 'Fabric.js'],
      printHighlights: [
        'Built two full-stack web applications to solve operational bottlenecks: NovaGenesis (online timesheet & leave management, 70 users) and SiteForce (field management & blueprint measurement, preparing for commercial launch).',
        'Led daily site operations, team coordination, material logistics, Quality Assurance (QA) inspections, and Health & Safety compliance across plastering projects.',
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
      items: ['Docker', 'Linux', 'Git', 'GitHub', 'DigitalOcean'],
    },
    {
      group: 'Hardware & IoT',
      items: ['ESP32', 'IoT Prototyping'],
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

  iot: [
    {
      title: 'Personal IoT & Embedded Projects',
      platform: 'ESP32',
      description:
        'When I am not building or inventing software to solve everyday problems, I am building personal hardware and IoT projects with ESP32 — exploring automation, sensors, and embedded systems while continuously learning and creating.',
      tech: ['ESP32', 'IoT', 'Automation'],
    },
  ],

  education: [
    {
      title: 'Graduation Certificate of Systems Development',
      institution: 'Universidade Paulista — Sorocaba',
      status: '',
      note: 'Two years of study completed towards a technical qualification in systems development.',
    },
  ],

  // certifications: [
  //   { title: 'Learning Vue.js', issuer: 'LinkedIn', date: '2021-06' },
  //   { title: 'Test-Driven Development in Django', issuer: 'LinkedIn', date: '2021-08' },
  //   { title: 'Python for Android, iOS, Win, Linux and Mac', issuer: 'Udemy', date: '2021-08' },
  //   { title: 'Deploying Django Apps: Make Your Site Go Live', issuer: 'LinkedIn', date: '2021-09' },
  //   { title: 'Building RESTful Web APIs with Django', issuer: 'LinkedIn', date: '2021-09' },
  //   { title: 'Become a Django Developer', issuer: 'LinkedIn', date: '2021-09' },
  // ],
}

export default resume

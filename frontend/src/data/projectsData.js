export const projectsData = [
  {
    slug: 'restify',
    title: 'RESTIFY',
    subtitle: 'Digital Wellbeing & Smart Screen-Time Control Platform',
    category: 'Web Development',
    categoryTag: 'Web Development',
    isVerified: true,
    thumbnail: '/images/restify-architecture.svg',
    summary:
      'Digital wellbeing and screen-time telemetry application offering automated session tracking, productivity analytics, and customizable web focus timers.',
    description:
      'RESTIFY empowers users to reclaim digital focus and optimize screen-time usage through intelligent telemetry and focus session controls. It provides a real-time responsive dashboard, session history analytics, and secure RESTful synchronization across client and server.',
    problem:
      'Modern digital distraction and unmonitored screen hours drastically diminish developer focus and productivity. Existing commercial blockers are often intrusive or lack detailed personal developer analytics.',
    solution:
      'A full-stack, non-intrusive wellbeing companion built with React, Vite, Node.js, and Express, enabling customizable focus intervals, activity tracking, and dashboard telemetry metrics.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Vercel', 'Render'],
    features: [
      'Interactive digital wellbeing dashboard with real-time focus timers',
      'Screen-time telemetry charts and historical trend visualizations',
      'RESTful API architecture hosted on Render with CORS and rate protection',
      'Client SPA deployed on Vercel Edge networks for low latency',
      'Session storage and customizable alert triggers',
    ],
    contribution:
      'Designed end-to-end full-stack architecture, developed the React dashboard with modular UI components, implemented Express REST endpoints, and deployed production pipelines on Vercel and Render.',
    architecture:
      'Client SPA built on React and Vite communicates via JSON over HTTPS to the Express REST API hosted on Render. State and telemetry are processed through centralized controllers with Mongoose models.',
    challenges:
      'Maintaining low-latency telemetry synchronization across distributed client tabs without excessive server polling; solved through client-side state buffers and efficient batch updates.',
    liveDemo: 'https://restify-6no6.vercel.app/dashboard',
    backendUrl: 'https://restify-p6wb.onrender.com/',
    github: 'https://github.com/sumitknic2006-wq', // Verified repository profile
    statusBadge: 'Live Verified Deployment',
  },
  {
    slug: 'ec-lab',
    title: 'EC LAB',
    subtitle: 'Smart Laboratory Project Repository & Verification System',
    category: 'Web Development',
    categoryTag: 'Web Development',
    isVerified: true,
    thumbnail: '/images/ec-lab-architecture.svg',
    summary:
      'Institutional laboratory project platform with multi-role governance, private AWS S3 asset storage, server-authoritative QR verification, and NFC hardware verification architecture.',
    description:
      'EC LAB is an institutional engineering laboratory platform built for the Department of Electronics & Communication Engineering. It manages the end-to-end governance lifecycle for student capstone deliverables, proprietary hardware schematics, PCB designs, and laboratory apparatus with role-based departmental reviews, private AWS S3 cloud storage, canonical QR verification, and NXP NTAG424 DNA NFC cryptographic verification architecture.',
    problem:
      'Academic hardware and engineering capstone projects frequently lack centralized archival, protected intellectual property storage for schematics and PCB Gerber files, and reliable physical verification for benchtop laboratory apparatus.',
    solution:
      'A full-stack MERN + AWS platform featuring role-based dashboards for students, faculty reviewers, and administrators, multi-stage review workflows, SSE-S3 encrypted private storage with 300-second presigned URLs, printable QR verification badges, and automated MongoDB-to-S3 backup recovery.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'AWS S3', 'AWS KMS', 'Tailwind CSS'],
    features: [
      'Multi-role academic governance dashboards for Students, Faculty Reviewers, and Administrators',
      'Multi-stage review workflow (draft → submitted → under_review → approved / rejected) with faculty feedback',
      'Private AWS S3 asset storage with SSE-S3 AES256 encryption and 300-second presigned download URLs',
      'Server-authoritative QR code verification (/verify/qr/:identifier) and printable A4 laboratory badges',
      'Granular access request approval engine and cryptographic NFC (NTAG424 DNA) verification architecture',
    ],
    contribution:
      'Architected and built the full-stack React 19 + Express 5 platform, implemented session-based RBAC authentication, integrated AWS S3 private storage and KMS key adapters, built QR badge verification, and deployed production pipelines on Vercel and Render.',
    architecture:
      'React 19 + Vite SPA on Vercel communicates with an Express 5.3 REST API on Render backed by MongoDB Atlas (Mongoose) for projects, sessions, and access requests, alongside AWS S3 for encrypted private deliverables and AWS KMS for cryptographic key operations.',
    challenges:
      'Enforcing strict intellectual property protection and zero-trust access control for private schematics while enabling instant public QR verification for approved physical hardware displays.',
    liveDemo: 'https://ec-lab-pydz.vercel.app/',
    backendUrl: 'https://ec-lab-backend-2rxn.onrender.com/',
    github: 'https://github.com/sumitknic2006-wq/EC-Lab',
    statusBadge: 'Live Verified Deployment',
  },
  {
    slug: 'dsa-in-cpp',
    title: 'DSA in C++ Practice Suite',
    subtitle: 'Algorithmic Solutions & Complexity Analysis Suite',
    category: 'DSA',
    categoryTag: 'DSA',
    isVerified: true,
    thumbnail: '/images/dsa-architecture.svg',
    summary:
      'Curated C++ algorithmic repository focusing on standard problem-solving patterns, step-by-step dry runs, and optimal asymptotic time/space complexity.',
    description:
      'A systematic problem-solving suite documenting C++ implementations for core algorithmic paradigms encountered on LeetCode and competitive programming platforms, complete with edge case analysis and invariant proofs.',
    problem:
      'Algorithmic learning often lacks clear documentation of dry-runs and time/space tradeoff rationales between naive and optimal solutions.',
    solution:
      'A structured collection classifying problems by algorithmic patterns (Two Pointers, Sliding Window, Monotonic Stack, BST) with thorough commentary and asymptotic benchmarking.',
    technologies: ['C++', 'STL', 'Algorithms', 'Data Structures', 'LeetCode'],
    features: [
      'Comprehensive pattern implementations in modern standard C++',
      'Step-by-step dry-run traces documenting pointer evolutions',
      'Formal Big-O time and space complexity evaluations',
      'Edge case validation suites for null pointers, duplicate values, and bounds',
    ],
    contribution:
      'Authoring clean C++ solutions utilizing optimal STL containers, documenting logic dry-runs, and maintaining code structure on GitHub.',
    architecture:
      'Structured C++ code modules categorized by algorithmic category with companion markdown specifications.',
    challenges:
      'Refining iterative solutions for complex tree traversals to achieve O(1) auxiliary space beyond recursion stacks.',
    liveDemo: '#dsa',
    backendUrl: '',
    github: 'https://github.com/sumitknic2006-wq',
    statusBadge: 'Active Daily Practice',
  },
];

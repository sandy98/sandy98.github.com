export interface ProjectItem {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  docsUrl?: string;
  docsLabel?: string;
  repoUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  featured?: boolean;
  year: string;
}

export const SITE = {
  title: 'Thinking I.T.',
  tagline: 'also dreaming I.T.',
  description:
    'Technical notes, open-source projects, and software engineering explorations by Domingo Savoretti.',
  url: 'https://sandy98.github.io',
  author: {
    name: 'Domingo Savoretti',
    handle: 'sandy98',
    email: 'esavoretti@gmail.com',
    github: 'https://github.com/sandy98',
    avatar: '/img/users/sandy98.jpg',
    bio: "I love programming computers and playing chess, though I think I'm better at the former. These days I build polyglot web servers across C++, Python, and Julia, native Web Components, and small tools that stay out of your way.",
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    name: 'Oxi',
    tagline: 'Polyglot Python Web Engine & Post-Modern ASGI Framework',
    description:
      'Write standard ASGI/WSGI Python once and run it on a 1.45 GB/sec C++23 engine with zero-copy sendfile(), a fast Julia engine, or pure Python — with built-in OxiApp routing, lifespan support, and native CGI/PHP.',
    stack: ['C++23', 'Python', 'Julia', 'ASGI 3.0'],
    docsUrl: 'https://oxi.readthedocs.io/en/latest/',
    docsLabel: 'Read the Docs',
    repoUrl: 'https://github.com/sandy98/oxi',
    featured: true,
    year: '2026',
  },
  {
    name: 'FlexMenu',
    tagline: 'Responsive Navigation Web Component Library',
    description:
      'Zero-dependency native Web Components that automatically adapt between horizontal desktop bars and portrait hamburger menus, styled through a Shadow DOM ColorMixin variable cascade.',
    stack: ['Web Components', 'ES Modules', 'Shadow DOM'],
    docsUrl: 'https://sandy98.github.io/flexmenu',
    docsLabel: 'Live Docs & Demo',
    repoUrl: 'https://github.com/sandy98/flexmenu',
    featured: true,
    year: '2026',
  },
  {
    name: 'Bicchiere',
    tagline: 'Python WSGI Micro-Framework',
    description:
      'A compact, straightforward Python WSGI micro-framework focused on clarity, minimal overhead, and direct control over request handling.',
    stack: ['Python', 'WSGI'],
    repoUrl: 'https://github.com/sandy98/bicchiere',
    featured: true,
    year: '2026',
  },
  {
    name: 'Awesome ASGI',
    tagline: 'Curated ASGI Ecosystem Directory',
    description:
      'A curated collection of ASGI servers, frameworks, middleware, tools, and learning resources for asynchronous Python web development.',
    stack: ['Python', 'ASGI', 'Curated List'],
    repoUrl: 'https://github.com/sandy98/awesome-asgi',
    featured: true,
    year: '2026',
  },
  {
    name: 'Chess Board Web Components',
    tagline: 'Interactive Chess UI & Move Validation',
    description:
      'Multiple explorations in building reusable chessboards — from native Web Components with built-in move validation to Vue and React boards plus base64 piece sets.',
    stack: ['Web Components', 'JavaScript', 'Vue', 'Chess'],
    repoUrl: 'https://github.com/sandy98/native-chess-board',
    demoUrl: '/public/chess-board-test/',
    demoLabel: 'Live Chess Demo',
    year: '2018–2026',
  },
  {
    name: 'Node Simple Router',
    tagline: 'Minimalistic HTTP Router for Node.js',
    description:
      'A lightweight, dependency-minimal HTTP router for Node.js with static serving, parameter routing, and classic documentation preserved right on this site.',
    stack: ['Node.js', 'JavaScript'],
    docsUrl: '/node-simple-router/',
    docsLabel: 'Archived Docs',
    repoUrl: 'https://github.com/sandy98/node-simple-router',
    year: '2013–2023',
  },
];

export const LEGACY_DEMOS = [
  {
    name: 'Regexp Test',
    description: 'Interactive JavaScript regular expression tester with PGN and chess move presets.',
    href: '/public/regex/',
    tag: 'Interactive Tool',
  },
  {
    name: 'ChessBoard + chess.js Demo',
    description: 'Interactive <chess-board> web component test page paired with @sandy98/chess.js.',
    href: '/public/chess-board-test/',
    tag: 'Web Component',
  },
  {
    name: 'Vue.js Chessboard Demo',
    description: 'Reactive chessboard playground built as a Vue component.',
    href: '/public/vue-chessboard/',
    tag: 'Vue Demo',
  },
  {
    name: 'Node Simple Router Docs',
    description: 'Original documentation site and examples for node-simple-router.',
    href: '/node-simple-router/',
    tag: 'Documentation',
  },
];

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ResumeData } from '../types';

export const INITIAL_RESUME_DATA: ResumeData = {
  personalInfo: {
    name: 'VIMAL SINGH',
    role: 'Full-Stack & AI/ML Engineer',
    college: 'CSJMU Kanpur',
    tagline: 'Building clinical AI systems, Java 21 + Next.js SaaS platforms, edge computer vision, and forensic security tools.',
    objective: 'Seeking Software Engineering, AI/ML, or Cloud/DevOps internships to build high-impact production systems.',
    summary: 'B.Tech Information Technology student (2023–2027) engineering dual-stream deep learning platforms, enterprise Java 21 + Spring Boot monoliths, edge YOLOv8 vision apps, and defense-grade data sanitization tools.',
    email: 'cvimal144@gmail.com',
    phone: '95699XXXXX',
    location: 'Kanpur, India',
    githubUrl: 'https://github.com/vimal-singh-dev',
    linkedinUrl: 'https://linkedin.com/in/vimal-singh-it',
    portfolioUrl: 'https://vimal-singh-portfolio.vercel.app',
    status: 'Open to Software, AI & Cloud Roles',
    strengths: [
      'End-to-end system ownership from model/DB design to deployment',
      'Strong foundation in Java, Python, TypeScript, and Cloud/DevOps',
      'Rapid prototyping and collaborative engineering in hackathons'
    ]
  },
  skills: [
    // Languages
    {
      id: 'python',
      name: 'Python',
      category: 'Languages',
      color: '#3b82f6',
      tags: ['Python 3.13', 'Deep Learning', 'FastAPI', 'Scripting'],
      description: 'Primary language for PyTorch AI/ML pipelines, FastAPI microservices, computer vision, and forensic tooling.'
    },
    {
      id: 'java',
      name: 'Java 21',
      category: 'Languages',
      color: '#f59e0b',
      tags: ['Java 21 LTS', 'Spring Boot 3.4', 'Modular Monoliths'],
      description: 'Enterprise backend engineering with Java 21, Spring Boot 3.4, PostgreSQL, and clean domain-driven architecture.'
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'Languages',
      color: '#6366f1',
      tags: ['Strict Typing', 'Next.js 15', 'React 19'],
      description: 'Type-safe full-stack web engineering across Next.js App Router, React, WebSockets, and interactive canvas UIs.'
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'Languages',
      color: '#eab308',
      tags: ['ES6+', 'WebGPU / Wasm', 'IndexedDB'],
      description: 'Browser-side edge inference, PWA offline queues, real-time WebRTC/Socket.io, and responsive web applications.'
    },
    {
      id: 'cpp',
      name: 'C++',
      category: 'Languages',
      color: '#06b6d4',
      tags: ['Data Structures', 'Algorithms', 'STL'],
      description: 'High-performance computing, memory fundamentals, Standard Template Library (STL), and competitive DSA.'
    },
    // AI / ML
    {
      id: 'pytorch-onnx',
      name: 'PyTorch & ONNX Runtime',
      category: 'AI / ML',
      color: '#ee4c2c',
      tags: ['EfficientNet-B3', 'Bi-LSTM', 'LSTM Autoencoder', 'ONNX'],
      description: 'Training hybrid CNN-RNN architectures, temporal attention models, anomaly detectors, and CPU/Web ONNX serving.'
    },
    {
      id: 'yolov8-opencv',
      name: 'YOLOv8 & OpenCV',
      category: 'AI / ML',
      color: '#00e5ff',
      tags: ['Object Detection', 'ONNX Web', 'Grad-CAM', 'Privacy Blurring'],
      description: 'Real-time client-side edge computer vision via WebGPU/Wasm, explainable Grad-CAM overlays, and image sanitization.'
    },
    // Web
    {
      id: 'nextjs-react',
      name: 'Next.js 15 & React 19',
      category: 'Web',
      color: '#38bdf8',
      tags: ['App Router', 'TailwindCSS', 'React Konva', 'Three.js'],
      description: 'Modern interactive frontends, drag-and-drop floor-plan designers, 3D visuals, and responsive dashboards.'
    },
    {
      id: 'fastapi-spring',
      name: 'FastAPI & Spring Boot',
      category: 'Web',
      color: '#10b981',
      tags: ['REST APIs', 'WebSockets', 'OpenAPI', 'Auth'],
      description: 'High-throughput REST and WebSocket APIs backed by PostgreSQL, SQLite, and structured observability.'
    },
    // Cloud / DevOps
    {
      id: 'docker',
      name: 'Docker & Compose',
      category: 'Cloud & DevOps',
      color: '#0ea5e9',
      tags: ['Containers', 'Multi-Service', 'Nginx', 'SeaweedFS'],
      description: 'Multi-container orchestration with Nginx reverse proxies, S3-compatible storage, and reproducible builds.'
    },
    {
      id: 'aws',
      name: 'AWS (EC2, IAM, S3, Lambda, VPC)',
      category: 'Cloud & DevOps',
      color: '#f97316',
      tags: ['EC2', 'IAM', 'S3', 'Lambda', 'VPC'],
      description: 'Cloud infrastructure provisioning, secure IAM permissions, S3 object storage, and serverless Lambda functions.'
    },
    {
      id: 'postgresql',
      name: 'PostgreSQL 16 & Observability',
      category: 'Cloud & DevOps',
      color: '#8b5cf6',
      tags: ['PostgreSQL', 'btree_gist', 'Prometheus', 'Grafana'],
      description: 'Exclusion constraints for conflict-free scheduling, immutable ledgers, and Prometheus/Grafana metrics.'
    },
    {
      id: 'linux',
      name: 'Linux & Bash',
      category: 'Cloud & DevOps',
      color: '#a855f7',
      tags: ['Shell Scripting', 'Permissions', 'CLI Automation'],
      description: 'Unix shell administration, environment configuration, daemon management, and automated terminal workflows.'
    },
    // Tools
    {
      id: 'git',
      name: 'Git & GitHub Actions',
      category: 'Tools',
      color: '#ef4444',
      tags: ['CI/CD', 'Version Control', 'Branching'],
      description: 'Distributed version control, automated CI pipelines, pull request workflows, and release management.'
    },
    {
      id: 'postman',
      name: 'Postman & Swagger',
      category: 'Tools',
      color: '#ff6c37',
      tags: ['API Testing', 'OpenAPI', 'WebSockets'],
      description: 'API endpoint validation, OpenAPI documentation verification, and client-server contract testing.'
    }
  ],
  projects: [
    {
      id: 'embryology-ai',
      title: 'Embryology AI & Incubator Monitor',
      category: 'AI & Computer Vision',
      description: 'Dual-stream hybrid CNN–Bi-LSTM & LSTM Autoencoder clinical decision support system for IVF blastocyst grading and incubator safety.',
      details: 'Combines an EfficientNet-B3 + 2-layer Bi-LSTM + Additive Temporal Attention model (Focal Loss, Grad-CAM) with an unsupervised LSTM Autoencoder for 10-second incubator telemetry anomaly detection, served via FastAPI, WebSockets, ONNX Runtime, SQLite, and Docker.',
      tags: ['Python 3.13', 'PyTorch', 'ONNX Runtime', 'FastAPI', 'WebSockets', 'Docker'],
      modelType: 'neural-sphere',
      githubUrl: 'https://github.com/vimal-singh-dev/BTP-Project'
    },
    {
      id: 'zerotrace',
      title: 'ZeroTrace® — Forensic & Sanitization',
      category: 'Forensics & Security',
      description: 'Integrated defense-grade data sanitization & forensic file recovery platform (NTRO SIH26149).',
      details: 'Combines cryptographic wiping engines and Windows desktop tooling with a real-time React 19 + Vite 7 + GSAP web dashboard backed by Python FastAPI.',
      tags: ['Python 3.11', 'FastAPI', 'React 19', 'Vite 7', 'TailwindCSS v4', 'GSAP'],
      modelType: 'quantum-core',
      githubUrl: 'https://github.com/vimal-singh-dev/zerotrace',
      liveUrl: 'https://zerotrace-gamma.vercel.app'
    },
    {
      id: 'studyzone',
      title: 'StudyZone Management System',
      category: 'Full-Stack & SaaS',
      description: 'Operations platform for private study libraries with interactive floor-plan design, shift-aware seat allocations, and QR attendance.',
      details: 'Engineered with Java 21 + Spring Boot 3.4 + Next.js 15 + PostgreSQL 16. Features a React Konva room builder, PostgreSQL btree_gist shift exclusion constraints, ZXing/PDFBox CR80 QR cards, and an immutable financial ledger.',
      tags: ['Java 21', 'Spring Boot 3.4', 'Next.js 15', 'PostgreSQL 16', 'React Konva'],
      modelType: 'spatial-prism',
      githubUrl: 'https://github.com/vimal-singh-dev/StudyZone-Management-System'
    },
    {
      id: 'libraryos',
      title: 'LibraryOS — Enterprise Monolith',
      category: 'Full-Stack & SaaS',
      description: 'Multi-branch enterprise Library Management System built as a Java 21 + Spring Boot 3.4 modular monolith paired with Next.js.',
      details: 'Containerized with Docker Compose including Nginx reverse proxy, SeaweedFS S3-compatible object storage, Mailpit dev SMTP, and Prometheus + Grafana observability.',
      tags: ['Java 21', 'Spring Boot 3.4', 'Next.js', 'Docker', 'Prometheus', 'Grafana'],
      modelType: 'cyber-cube',
      githubUrl: 'https://github.com/vimal-singh-dev/library-management-system-'
    },
    {
      id: 'roadguard-ai',
      title: 'RoadGuard AI — Pothole Detection',
      category: 'AI & Computer Vision',
      description: 'Edge-inference road damage & pothole detection platform running YOLOv8 directly in the browser.',
      details: 'Executes YOLOv8 client-side via ONNX Runtime Web (WebGPU/Wasm), buffers reports offline with IndexedDB PWA sync, blurs faces with OpenCV, deduplicates within 10m, and dispatches alerts on a Leaflet authority portal.',
      tags: ['YOLOv8', 'ONNX Runtime Web', 'OpenCV', 'IndexedDB PWA', 'Leaflet'],
      modelType: 'hologram-torus',
      githubUrl: 'https://github.com/vimal-singh-dev/pothole-detection'
    },
    {
      id: 'greenwipe',
      title: 'GreenWipe — Verifiable Data Erasure',
      category: 'Forensics & Security',
      description: 'Secure, eco-friendly master-slave data erasure with real-time blockchain verification & carbon impact tracking.',
      details: 'Provides AI-guided sanitization workflows, tamper-evident blockchain-anchored audit certificates, and environmental impact metrics.',
      tags: ['Security', 'Blockchain Verification', 'AI Guidance', 'Vercel'],
      modelType: 'neural-sphere',
      githubUrl: 'https://github.com/vimal-singh-dev/GreenWipe--Data-Wiping-',
      liveUrl: 'https://greenwipe.vercel.app/'
    },
    {
      id: 'orenexus',
      title: 'OreNexus — Manganese Intelligence',
      category: 'AI & Computer Vision',
      description: 'Autonomous manganese reserve & production intelligence platform (Ministry of Steel & MOIL).',
      details: 'Combines AI/ML and satellite/space technology insights in an interactive React 18 + Vite + Tailwind + GSAP dashboard.',
      tags: ['React 18', 'Vite', 'TailwindCSS', 'GSAP', 'Space Tech'],
      modelType: 'spatial-prism',
      githubUrl: 'https://github.com/vimal-singh-dev/OreNexus',
      liveUrl: 'https://ore-nexus.vercel.app'
    },
    {
      id: 'codecollab',
      title: 'CodeCollab — Real-Time IDE',
      category: 'Productivity',
      description: 'Real-time collaborative code editor with WebRTC video/audio chat and multi-language code execution.',
      details: 'Built with Next.js 14, TypeScript, Monaco Editor, Zustand, Express, Socket.io, and SimplePeer WebRTC for synchronized multi-cursor coding rooms.',
      tags: ['Next.js 14', 'TypeScript', 'Socket.io', 'WebRTC', 'Monaco Editor'],
      modelType: 'cyber-cube',
      githubUrl: 'https://github.com/vimal-singh-dev/codecollab'
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      title: 'AWS Solutions Architecture Job Simulation',
      issuer: 'Forage'
    },
    {
      id: 'cert-2',
      title: 'DevOps Pre-requisite Course',
      issuer: 'KodeKloud'
    },
    {
      id: 'cert-3',
      title: 'Web Development with Java Spring',
      issuer: 'MindLuster'
    }
  ],
  achievements: [
    {
      id: 'achieve-1',
      title: 'Front-End Development Competition',
      organization: 'CSJMU Kanpur'
    }
  ],
  education: [
    {
      id: 'edu-btech',
      degree: 'B.Tech — Information Technology',
      institution: 'CSJMU Kanpur',
      period: '2023–2027',
      score: 'CGPA: 6.52 (Ongoing)'
    },
    {
      id: 'edu-12th',
      degree: 'Intermediate (12th)',
      institution: 'UP Board',
      score: '78.6%'
    }
  ],
  strengths: [
    'End-to-end system ownership from model & DB design to deployment',
    'Strong foundation in Java, Python, TypeScript, and Cloud/DevOps',
    'Rapid prototyping and collaborative engineering in hackathons'
  ]
};

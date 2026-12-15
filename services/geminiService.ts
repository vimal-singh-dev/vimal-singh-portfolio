/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { INITIAL_RESUME_DATA } from "../data/resumeData";

const API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat | null => {
  if (!API_KEY) return null;
  if (chatSession) return chatSession;

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    const resumeContext = JSON.stringify(INITIAL_RESUME_DATA);

    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are the portfolio and resume assistant for VIMAL SINGH.
        
Here are the verified details from his resume:
- Name: Vimal Singh
- Education: B.Tech in Information Technology from CSJMU Kanpur (2023–2027, CGPA: 6.52 ongoing), Intermediate (12th) from UP Board (78.6%)
- Location: Kanpur, India
- Contact: cvimal144@gmail.com, 9569944197
- Links: linkedin.com/in/vimal-singh-it, github.com/vimal-singh-dev, vimal-singh-portfolio.vercel.app
- Profile: B.Tech IT student (2023–2027) building clinical AI systems, Java 21 + Spring Boot + Next.js SaaS platforms, edge YOLOv8 vision apps, and defense-grade forensics tools.
- Career Objective: Seeking Software Engineering, AI/ML, or Cloud/DevOps internships.
- Languages: Python 3.13, Java 21, TypeScript, JavaScript, C++
- AI/ML: PyTorch, ONNX Runtime, YOLOv8, OpenCV, EfficientNet-B3, Bi-LSTM, Grad-CAM
- Web & Backend: Next.js 15, React 19, Spring Boot 3.4, FastAPI, Node.js, Socket.io
- Cloud/DevOps: Docker & Compose, AWS (EC2, IAM, S3, Lambda, VPC), PostgreSQL 16, Prometheus, Grafana, Linux, Git
- Projects:
  1. Embryology AI & Incubator Monitor (BTP-Project, 28 commits) – Dual-stream hybrid CNN–Bi-LSTM & LSTM Autoencoder clinical system.
  2. ZeroTrace® (zerotrace, 42 commits, live: zerotrace-gamma.vercel.app) – Defense-grade data sanitization & forensic recovery platform.
  3. StudyZone Management System (20 commits) – Java 21 + Spring Boot 3.4 + Next.js 15 + PostgreSQL 16 study library operations platform.
  4. LibraryOS (10 commits) – Multi-branch Java 21 + Spring Boot 3.4 + Next.js monolith with Docker, Prometheus, and Grafana.
  5. RoadGuard AI (pothole-detection) – Edge YOLOv8 browser inference via ONNX Runtime Web + IndexedDB PWA.
  6. GreenWipe (15 commits, live: greenwipe.vercel.app) – Blockchain-verified eco-friendly data erasure.
  7. OreNexus (live: ore-nexus.vercel.app) – Autonomous manganese reserve & production intelligence.
  8. CodeCollab – Real-time collaborative code editor with WebRTC video/audio.
- Certifications:
  1. AWS Solutions Architecture Job Simulation – Forage
  2. DevOps Pre-requisite Course – KodeKloud
  3. Web Development with Java Spring – MindLuster
- Achievements: Front-End Development Competition – CSJMU Kanpur
- Strengths: Quick learner with strong ownership mindset, Good communication and teamwork, Problem-solving and analytical thinking.

Strict Instruction: ONLY state verified facts from Vimal Singh's resume above. Keep responses concise, clear, and polite.`,
      },
    });

    return chatSession;
  } catch (err) {
    console.warn("Could not initialize Gemini live chat:", err);
    return null;
  }
};

// Smart fallback answer generator strictly based on Vimal Singh's resume
const generateLocalFallbackAnswer = (query: string): string => {
  const q = query.toLowerCase();

  if (q.includes('skill') || q.includes('language') || q.includes('tech') || q.includes('stack') || q.includes('python') || q.includes('aws')) {
    return `Vimal's technical skills include:
- **Languages:** Python 3.13, Java 21, TypeScript, JavaScript, C++
- **AI / ML & Vision:** PyTorch, ONNX Runtime, YOLOv8, OpenCV, Grad-CAM
- **Web & Backend:** Next.js 15, React 19, Spring Boot 3.4, FastAPI, Socket.io
- **Cloud, Data & DevOps:** PostgreSQL 16, Docker & Compose, AWS, Prometheus, Grafana, Linux, Git`;
  }
  
  if (q.includes('project') || q.includes('embryology') || q.includes('zerotrace') || q.includes('studyzone') || q.includes('greenwipe') || q.includes('pothole')) {
    return `Vimal's top engineering projects include:
1. **Embryology AI & Incubator Monitor** – Dual-stream PyTorch CNN–Bi-LSTM & LSTM Autoencoder clinical system.
2. **ZeroTrace®** – Defense-grade data sanitization & forensic recovery platform (42 commits).
3. **StudyZone Management System** – Java 21 + Spring Boot 3.4 + Next.js 15 + PostgreSQL 16 operations platform.
4. **LibraryOS** – Enterprise Java 21 + Spring Boot modular monolith with Docker, Prometheus & Grafana.
5. **RoadGuard AI** – Client-side YOLOv8 pothole detection via ONNX Runtime Web & IndexedDB PWA.
6. **GreenWipe** – Blockchain-verified eco-friendly data erasure.`;
  }

  if (q.includes('education') || q.includes('college') || q.includes('cgpa') || q.includes('degree')) {
    return `Vimal is pursuing **B.Tech in Information Technology** at **CSJMU Kanpur** (2023–2027) with a CGPA of 6.52 (Ongoing). He completed his Intermediate (12th) from UP Board with 78.6%.`;
  }

  if (q.includes('cert') || q.includes('achievement') || q.includes('forage')) {
    return `Vimal holds certifications in:
- **AWS Solutions Architecture Virtual Experience** (Forage)
- **Web Development with Java Spring** (MindLuster)
- **Digital Strategy & Photo Editing** (MindLuster)
He also won recognition in the **Front-End Development Competition at CSJMU Kanpur**.`;
  }

  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone') || q.includes('internship')) {
    return `You can contact Vimal directly:
- **Email:** cvimal144@gmail.com
- **Phone:** 9569944197
- **LinkedIn:** linkedin.com/in/vimal-singh-it
- **GitHub:** github.com/vimal-singh-dev
He is actively seeking an **internship in Software Development, Cloud, or DevOps**!`;
  }

  return `Vimal Singh is an Information Technology student at CSJMU Kanpur passionate about Software Development, Cloud (AWS), and DevOps. You can ask about his skills (Python, Java, C++, JS/TS, AWS, Linux, Docker), projects (Habit Tracker, UFDR Analyzer, GreenWipe), or contact him at **cvimal144@gmail.com**.`;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initializeChat();
    if (chat) {
      const response: GenerateContentResponse = await chat.sendMessage({ message });
      if (response.text) return response.text;
    }
  } catch (error) {
    console.warn("Gemini Live Chat Error, falling back to local resume knowledge engine:", error);
  }

  return generateLocalFallbackAnswer(message);
};


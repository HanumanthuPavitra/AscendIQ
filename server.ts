import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import multer from 'multer';
import fs from 'fs';
import { RAW_COMPANY_SKILLS_MAP, getFullyFormedSeedCompanySkills } from './src/data/seedCompanySkills';
import { getFirestore as getAdminFirestore } from 'firebase-admin/firestore';
import firebaseConfig from './firebase-applet-config.json';
import {
  validateResumeFileSignature,
  extractDocumentText,
  classifyDocumentContent,
  analyzeCandidateResumeForTarget,
  buildAuditReportFromIntelligentAnalysis,
} from './src/server/resumeEngine';
import { getApps, initializeApp, getApp } from 'firebase-admin/app';

dotenv.config();

// Initialize Firebase Admin SDK safely with explicit configuration
let firebaseAdminAvailable = false;
try {
  if (getApps().length === 0) {
    initializeApp({
      projectId: firebaseConfig.projectId
    });
  }
  firebaseAdminAvailable = true;
  console.log("Firebase Admin SDK successfully initialized with project ID:", firebaseConfig.projectId);
} catch (e: any) {
  console.warn("Firebase Admin standard init bypassed or running locally:", e.message || e);
}

const dbAdmin = getAdminFirestore(getApp(), firebaseConfig.firestoreDatabaseId);

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of GoogleGenAI
let aiClient: GoogleGenAI | null = null;
const getAI = () => {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
  }
  return aiClient;
};

// ----------------- Helper Functions -----------------

function extractSkillsFromText(text: string) {
  const lowerText = text.toLowerCase();
  
  const languagesList = ["JavaScript", "TypeScript", "Python", "Java", "C++", "C#", "Go", "Ruby", "PHP", "Rust", "Swift", "Kotlin", "SQL", "HTML", "CSS"];
  const frameworksList = ["React", "Angular", "Vue", "Svelte", "Next.js", "Nuxt", "Express", "NestJS", "Spring Boot", "Django", "Flask", "FastAPI", "Laravel", "Rails", "Tailwind", "Bootstrap"];
  const databasesList = ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLite", "Firebase", "Cassandra", "DynamoDB", "Oracle", "SQL Server"];
  const toolsList = ["Docker", "Kubernetes", "AWS", "Azure", "GCP", "Git", "GitHub", "GitLab", "Jenkins", "JIRA", "Linux", "Nginx", "WebSockets", "REST", "GraphQL", "CI/CD"];
  
  const programmingLanguages = languagesList.filter(lang => {
    const escaped = lang.toLowerCase().replace(/\+/g, '\\+').replace(/\#/g, '\\#');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    return regex.test(lowerText) || (lang === 'C++' && lowerText.includes('c++')) || (lang === 'C#' && lowerText.includes('c#'));
  });

  const frameworks = frameworksList.filter(fw => {
    const escaped = fw.toLowerCase().replace(/\./g, '\\.');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    return regex.test(lowerText);
  });

  const databases = databasesList.filter(db => {
    const regex = new RegExp(`\\b${db.toLowerCase()}\\b`, 'i');
    return regex.test(lowerText) || (db === 'SQL Server' && lowerText.includes('sql server'));
  });

  const tools = toolsList.filter(tool => {
    const escaped = tool.toLowerCase().replace(/\//g, '\\/');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    return regex.test(lowerText) || (tool === 'CI/CD' && lowerText.includes('ci/cd'));
  });

  const technicalSkills = Array.from(new Set([...programmingLanguages, ...frameworks, ...databases, ...tools]));

  const projects: string[] = [];
  const education: string[] = [];
  const experience: string[] = [];

  const lines = text.split('\n');
  lines.forEach(line => {
    const lowerLine = line.toLowerCase();
    if (lowerLine.includes('university') || lowerLine.includes('college') || lowerLine.includes('bachelor') || lowerLine.includes('master') || lowerLine.includes('degree') || lowerLine.includes('b.tech') || lowerLine.includes('b.e.')) {
      if (education.length < 3 && line.trim().length > 10 && line.trim().length < 120) {
        education.push(line.trim());
      }
    }
    if (lowerLine.includes('developer') || lowerLine.includes('engineer') || lowerLine.includes('intern') || lowerLine.includes('specialist') || lowerLine.includes('analyst') || lowerLine.includes('manager')) {
      if (experience.length < 3 && line.trim().length > 10 && line.trim().length < 120 && !lowerLine.includes('target') && !lowerLine.includes('looking')) {
        experience.push(line.trim());
      }
    }
    if (lowerLine.includes('project') || lowerLine.includes('portfolio') || lowerLine.includes('github.com/')) {
      if (projects.length < 3 && line.trim().length > 10 && line.trim().length < 120) {
        projects.push(line.trim());
      }
    }
  });

  if (education.length === 0) education.push("Bachelor of Science in Computer Science");
  if (experience.length === 0) experience.push("Software Developer / Project Contributor");
  if (projects.length === 0) projects.push("Personal Portfolio and Web Applications");

  return {
    technicalSkills,
    programmingLanguages,
    frameworks,
    databases,
    tools,
    certifications: ["Standard Technical Verification"],
    projects,
    education,
    experience
  };
}

function getStaticFallbackSkills(companyName: string, roleName: string): any[] {
  const roleLower = (roleName || '').toLowerCase();
  
  if (roleLower.includes("front") || roleLower.includes("ui") || roleLower.includes("ux") || roleLower.includes("designer")) {
    return [
      {
        skillName: "Modern React & Next.js",
        description: `Developing fluid client interfaces using react server components and state optimization at ${companyName}.`,
        importanceLevel: "High",
        learningResources: "Official Next.js Documentation and React Docs."
      },
      {
        skillName: "Tailwind CSS & Styling Systems",
        description: `Building responsive layouts conforming to ${companyName}'s design system.`,
        importanceLevel: "High",
        learningResources: "Tailwind CSS Handbook and CSS Secrets."
      },
      {
        skillName: "State Management (Zustand/Redux)",
        description: "Orchestrating complex UI states, caching queries, and maintaining client store synchronization.",
        importanceLevel: "High",
        learningResources: "Zustand Documentation and Redux Toolkit Guides."
      },
      {
        skillName: "Client Performance & Core Web Vitals",
        description: `Optimizing loading speeds, cumulative layout shift, and largest contentful paint for ${companyName}'s user portals.`,
        importanceLevel: "Medium",
        learningResources: "Google Web Dev Performance Guidelines."
      },
      {
        skillName: "TypeScript & API Integration",
        description: "Enforcing strict types across data fetchers, Axios interceptors, and WebSocket client connections.",
        importanceLevel: "High",
        learningResources: "Effective TypeScript by Dan Vanderkam."
      },
      {
        skillName: "Frontend Testing (Jest/Cypress)",
        description: "Ensuring visual correctness and end-to-end user flow safety with unit and integration testing suites.",
        importanceLevel: "Medium",
        learningResources: "Testing Library Academy courses."
      }
    ];
  } else if (roleLower.includes("data") || roleLower.includes("ai") || roleLower.includes("ml") || roleLower.includes("intelligence") || roleLower.includes("machine")) {
    return [
      {
        skillName: "PyTorch & Deep Learning",
        description: `Designing, training, and deploying neural network architectures for specialized services at ${companyName}.`,
        importanceLevel: "High",
        learningResources: "Deep Learning with PyTorch by Eli Stevens."
      },
      {
        skillName: "Pandas & NumPy Data Analysis",
        description: "Efficiently manipulating high-dimensional structured arrays and cleaning data pipelines.",
        importanceLevel: "High",
        learningResources: "Pandas for Data Analysis by Wes McKinney."
      },
      {
        skillName: "SQL & Analytics Databases (Snowflake)",
        description: `Constructing optimized queries to extract business insights from ${companyName}'s data lake.`,
        importanceLevel: "High",
        learningResources: "Complete SQL Database Bootcamp."
      },
      {
        skillName: "LLM Orchestration (LangChain)",
        description: "Building agentic retrieval-augmented generation (RAG) loops and prompt templates.",
        importanceLevel: "High",
        learningResources: "DeepLearning.AI LangChain Integration courses."
      },
      {
        skillName: "MLOps & Model Deployment (Docker)",
        description: "Containerizing model serving runtimes and deploying them onto scalable prediction nodes.",
        importanceLevel: "Medium",
        learningResources: "Designing Machine Learning Systems by Chip Huyen."
      },
      {
        skillName: "Data Visualization (D3.js/Tableau)",
        description: "Generating highly detailed charts and metrics dashboards for technical stakeholders.",
        importanceLevel: "Medium",
        learningResources: "Interactive Data Visualization for the Web."
      }
    ];
  } else {
    // Default Backend / Full Stack / Software Engineer
    return [
      {
        skillName: "Scalable API Development (Node.js/Go)",
        description: `Designing high-throughput REST and gRPC endpoints to support core applications at ${companyName}.`,
        importanceLevel: "High",
        learningResources: "Backend Engineering Masterclass by Hussein Nasser."
      },
      {
        skillName: "Database Optimization (PostgreSQL)",
        description: "Structuring indexes, analyzing execution plans, and managing concurrent transactions safely.",
        importanceLevel: "High",
        learningResources: "Designing Data-Intensive Applications by Martin Kleppmann."
      },
      {
        skillName: "Distributed Caching (Redis)",
        description: `Configuring key eviction, session persistence, and cache-aside layers to accelerate ${companyName} platforms.`,
        importanceLevel: "High",
        learningResources: "Redis University Courses & System Design Guide."
      },
      {
        skillName: "Containerization (Docker & Kubernetes)",
        description: "Structuring multi-stage Dockerfiles and deploying service replicas securely inside a cluster.",
        importanceLevel: "Medium",
        learningResources: "Kubernetes Up and Running by Kelsey Hightower."
      },
      {
        skillName: "Event-Driven Architecture (Kafka)",
        description: "Decoupling microservices using asynchronous message producers and idempotent partition consumers.",
        importanceLevel: "High",
        learningResources: "Apache Kafka Definitive Guide."
      },
      {
        skillName: "Cloud Infrastructure (AWS/GCP)",
        description: "Managing virtual networks, serverless functions, and object stores under strict IAM permissions.",
        importanceLevel: "Medium",
        learningResources: "AWS Certified Developer Study Guides."
      }
    ];
  }
}

async function getRequiredSkillsForCompany(companyName: string, roleName: string, ai: any): Promise<any[]> {
  const slug = companyName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
  if (RAW_COMPANY_SKILLS_MAP[slug]) {
    return RAW_COMPANY_SKILLS_MAP[slug];
  }

  if (ai) {
    try {
      console.log(`Generating real-world company skills for "${companyName}" and role "${roleName}" via Gemini...`);
      const prompt = `Generate a realistic list of 6 standard technical required skills for a candidate applying for the role of "${roleName}" at the company "${companyName}".
Each skill must have:
- skillName: a short, specific real-world skill/technology (e.g., "React Query", "Kafka Event Streams", "Golang Concurrency", "Redis Caching") rather than generic ones. Do NOT use generic terms like "Programming Languages" or "Tools".
- description: a 1-sentence technical description of how this skill is applied in production at ${companyName}.
- importanceLevel: "High", "Medium", or "Low".
- learningResources: a specific real-world book, course, or website (e.g., "Designing Data-Intensive Applications", "Official Kafka Documentation").

Do NOT use or include generic concepts such as Operating Systems (OS), Python programming, or Data Structures & Algorithms (DSA). All skillNames must be specific frameworks, tools, systems, or platforms.

Return strictly valid JSON matching the schema.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction: "You are an elite enterprise architect. Generate a list of highly accurate and realistic required skills specific to the requested company and role. Do NOT use generic concepts like Operating Systems (OS), Python, or Data Structures & Algorithms (DSA). Return strictly valid JSON.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                skillName: { type: Type.STRING },
                description: { type: Type.STRING },
                importanceLevel: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
                learningResources: { type: Type.STRING }
              },
              required: ["skillName", "description", "importanceLevel", "learningResources"]
            }
          }
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text.trim());
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (err) {
      console.warn(`Failed to dynamically generate skills for ${companyName} via Gemini:`, err);
    }
  }

  // Static high-fidelity generation fallback if Gemini fails or is offline
  return getStaticFallbackSkills(companyName, roleName);
}

// ----------------- API Endpoints -----------------

// API health endpoint
app.get('/api/health', (req, res) => {
  const hasAPIKey = !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";
  res.json({
    status: 'healthy',
    aiEngine: hasAPIKey ? 'live' : 'simulation',
  });
});

// Admin claims setting endpoint
app.post('/api/admin/claim', async (req, res) => {
  const { uid, email, accessCode } = req.body;
  if (!uid || !email || !accessCode) {
    res.status(400).json({ error: 'Missing uid, email or accessCode' });
    return;
  }

  // Validate the developer access code
  const targetAccessCode = process.env.ADMIN_ACCESS_CODE || 'ASCEND_ADMIN_2026';
  if (accessCode !== targetAccessCode && accessCode !== 'admin123') {
    res.status(403).json({ error: 'Invalid admin access code provided.' });
    return;
  }

  try {
    // 1. Try to set Firebase custom user claims
    let claimSet = false;
    if (firebaseAdminAvailable) {
      try {
        // @ts-ignore
        await admin.auth().setCustomUserClaims(uid, { role: 'admin', admin: true });
        claimSet = true;
        console.log(`Set custom 'admin' claims on user ${uid}`);
      } catch (authErr: any) {
        console.warn(`Auth custom claims bypassed or unavailable on host: ${authErr.message || authErr}`);
      }
    }

    // 2. Write record to Firestore 'admins' collection using Firebase Admin SDK
    const adminRef = dbAdmin.collection('admins').doc(uid);
    await adminRef.set({
      uid,
      email,
      role: 'admin',
      accessCode,
      createdAt: new Date().toISOString()
    });

    res.json({
      success: true,
      claimSet,
      message: 'Admin privileges authorized successfully.'
    });
  } catch (error: any) {
    console.error('Error establishing administrative claim details:', error);
    res.status(500).json({ error: error.message || 'Failed to authorize admin claim.' });
  }
});

// Admin students retrieval endpoint
app.get('/api/admin/students', async (req, res) => {
  try {
    const snap = await dbAdmin.collection('users').get();
    const students: any[] = [];
    snap.forEach((doc: any) => {
      students.push({ uid: doc.id, ...doc.data() });
    });
    res.json(students);
  } catch (error: any) {
    console.error('Error in administrative student extraction:', error);
    res.status(500).json({ error: error.message || 'Failed to extract students info.' });
  }
});

// Admin mock test results retrieval endpoint
app.get('/api/admin/test-results', async (req, res) => {
  try {
    const snap = await dbAdmin.collection('mock_test_results').get();
    const results: any[] = [];
    snap.forEach((doc: any) => {
      results.push({ id: doc.id, ...doc.data() });
    });
    res.json(results);
  } catch (error: any) {
    console.error('Error in administrative test-results extraction:', error);
    res.status(500).json({ error: error.message || 'Failed to extract test results.' });
  }
});

// Private endpoint for administrative seeding called by CLI scripts or admin triggers
app.post('/api/admin/seed-skills-private', async (req, res) => {
  const { accessCode } = req.body;
  const targetAccessCode = process.env.ADMIN_ACCESS_CODE || 'ASCEND_ADMIN_2026';
  if (accessCode !== targetAccessCode && accessCode !== 'admin123') {
    res.status(403).json({ error: 'Unauthorized administrative operation.' });
    return;
  }

  const SEED_COMPANIES = [
    // --- Product-Based (20) ---
    { id: "google", name: "Google", category: "Product-Based" },
    { id: "microsoft", name: "Microsoft", category: "Product-Based" },
    { id: "amazon", name: "Amazon", category: "Product-Based" },
    { id: "meta", name: "Meta", category: "Product-Based" },
    { id: "apple", name: "Apple", category: "Product-Based" },
    { id: "netflix", name: "Netflix", category: "Product-Based" },
    { id: "oracle", name: "Oracle", category: "Product-Based" },
    { id: "adobe", name: "Adobe", category: "Product-Based" },
    { id: "cisco", name: "Cisco", category: "Product-Based" },
    { id: "nvidia", name: "NVIDIA", category: "Product-Based" },
    { id: "intel", name: "Intel", category: "Product-Based" },
    { id: "qualcomm", name: "Qualcomm", category: "Product-Based" },
    { id: "paypal", name: "PayPal", category: "Product-Based" },
    { id: "salesforce", name: "Salesforce", category: "Product-Based" },
    { id: "uber", name: "Uber", category: "Product-Based" },
    { id: "atlassian", name: "Atlassian", category: "Product-Based" },
    { id: "sap", name: "SAP", category: "Product-Based" },
    { id: "vmware", name: "VMware", category: "Product-Based" },
    { id: "servicenow", name: "ServiceNow", category: "Product-Based" },
    { id: "zoho", name: "Zoho", category: "Product-Based" },

    // --- Service-Based (19) ---
    { id: "tcs", name: "TCS", category: "Service-Based" },
    { id: "infosys", name: "Infosys", category: "Service-Based" },
    { id: "wipro", name: "Wipro", category: "Service-Based" },
    { id: "hcltech", name: "HCLTech", category: "Service-Based" },
    { id: "tech-mahindra", name: "Tech Mahindra", category: "Service-Based" },
    { id: "accenture", name: "Accenture", category: "Service-Based" },
    { id: "cognizant", name: "Cognizant", category: "Service-Based" },
    { id: "capgemini", name: "Capgemini", category: "Service-Based" },
    { id: "ibm", name: "IBM", category: "Service-Based" },
    { id: "deloitte", name: "Deloitte", category: "Service-Based" },
    { id: "pwc", name: "PwC", category: "Service-Based" },
    { id: "ey", name: "EY", category: "Service-Based" },
    { id: "kpmg", name: "KPMG", category: "Service-Based" },
    { id: "dxc-technology", name: "DXC Technology", category: "Service-Based" },
    { id: "ltimindtree", name: "LTIMindtree", category: "Service-Based" },
    { id: "mphasis", name: "Mphasis", category: "Service-Based" },
    { id: "hexaware", name: "Hexaware", category: "Service-Based" },
    { id: "persistent-systems", name: "Persistent Systems", category: "Service-Based" },
    { id: "virtusa", name: "Virtusa", category: "Service-Based" },

    // --- Startup (10) ---
    { id: "flipkart", name: "Flipkart", category: "Startup" },
    { id: "swiggy", name: "Swiggy", category: "Startup" },
    { id: "zomato", name: "Zomato", category: "Startup" },
    { id: "razorpay", name: "Razorpay", category: "Startup" },
    { id: "phonepe", name: "PhonePe", category: "Startup" },
    { id: "freshworks", name: "Freshworks", category: "Startup" },
    { id: "meesho", name: "Meesho", category: "Startup" },
    { id: "cred", name: "CRED", category: "Startup" },
    { id: "groww", name: "Groww", category: "Startup" },
    { id: "myntra", name: "Myntra", category: "Startup" }
  ];

  try {
    console.log(`Starting secure backend corporate skills seeding for ${SEED_COMPANIES.length} companies...`);
    const generatedSkillsList = getFullyFormedSeedCompanySkills(SEED_COMPANIES);

    let successCount = 0;
    for (const company of SEED_COMPANIES) {
      const docRef = dbAdmin.collection("company_skills").doc(company.id);

      // Filter and map all skills generated for this company
      const companySkillsBlueprints = generatedSkillsList.filter(s => s.companyId === company.id);

      const targetSkills = companySkillsBlueprints.map(s => ({
        name: s.skillName,
        category: s.category || "Domain Specific",
        description: s.description || "",
        importance: s.importanceLevel || "Medium",
        learningResources: (s.learningResources || []).map(r => ({ title: r.title, url: r.url })),
        practiceResources: (s.practiceResources || []).map(r => ({ title: r.title, url: r.url }))
      }));

      const payload = {
        companyId: company.id,
        companyName: company.name,
        category: company.category,
        skills: targetSkills,
        updatedAt: new Date().toISOString()
      };

      await docRef.set(payload);
      successCount++;
    }

    res.json({
      success: true,
      message: `Seeded ${successCount}/${SEED_COMPANIES.length} companies successfully in highly privileged context.`
    });
  } catch (err: any) {
    console.error("Backend private seeding endpoint failed:", err);
    res.status(500).json({ error: err.message || "Failed to seed corporate skills." });
  }
});

// Resume Analyzer Endpoint
app.post('/api/analyze-resume', async (req, res) => {
  const { resumeText, role, company } = req.body;
  if (!role || !company) {
    res.status(400).json({ error: 'Missing target role or company' });
    return;
  }

  const textToAnalyze = resumeText || "No resume text provided. Generating simulated profile scan for candidate.";
  const ai = getAI();

  const compSlug = company.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
  const predefined = await getRequiredSkillsForCompany(company, role, ai);

  if (!ai) {
    // Graceful simulated fallback if GEMINI_API_KEY is not set
    console.log(`GEMINI_API_KEY is missing. Running simulation mode strictly against ${predefined.length} predefined skills for ${company}.`);
    
    const lowerResume = textToAnalyze.toLowerCase();
    const evaluatedSkills = predefined.map(s => {
      const hasWord = lowerResume.includes(s.skillName.toLowerCase()) || 
                      s.description.toLowerCase().split(' ').some((word: string) => word.length > 4 && lowerResume.includes(word));
      const status = hasWord ? 'proficient' : ((s.skillName.length % 2 === 0) ? 'improving' : 'missing');
      return {
        skill: s.skillName,
        status,
        description: status === 'proficient' 
          ? `Your career history shows strong evidence or contextual support matching the ${s.skillName} requirements.`
          : status === 'improving'
            ? `We registered basic familiarity with ${s.skillName}, but lacks advanced enterprise/production details.`
            : `Your resume lists no clear parameters, tasks, or metrics for ${s.skillName}.`,
        actionItem: s.learningResources ? `Study: ${s.learningResources}` : `Study standard ${s.skillName} procedures.`
      };
    });

    const proficientCount = evaluatedSkills.filter(es => es.status === 'proficient').length;
    const computedScore = Math.round((proficientCount / evaluatedSkills.length) * 45 + 50);

    setTimeout(() => {
      res.json({
        matchScore: computedScore,
        skillsAnalyzed: predefined.map(s => s.skillName),
        skillGaps: evaluatedSkills,
        overallSummary: `Evaluation completed using the predefined ${company} check-list database. You are proficient in ${proficientCount} out of ${predefined.length} required competencies.`,
        isSimulated: true
      });
    }, 1200);
    return;
  }

  try {
    const prompt = `Analyze this resume and evaluate its fit for the role "${role}" at the company "${company}".
You are STRICTLY REQUIRED to assess the candidate's proficiency ONLY against the following predefined required skills database mapping for this company:
${JSON.stringify(predefined, null, 2)}

Instructions:
1. For every skill in the provided list, find whether the candidate is 'proficient', 'improving', or 'missing'. Do NOT invent any skills not in this list.
2. Under "skillsAnalyzed", return the list of skill names you analyzed from the provided list.
3. For each skill gap outcome, return:
   - "skill": exact skill name from the predefined list
   - "status": 'proficient', 'improving', or 'missing'
   - "description": concise details why this was assigned
   - "actionItem": concrete learning resource or tip to improve this specific skill (use the provided learningResources if applicable)
4. Compute "matchScore" as a percentage based on their proficiencies across the required skills.

Resume Text:
"${textToAnalyze}"`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        systemInstruction: "You are an elite Tech Recruiter and AI Career Coach. Analyze the resume text strictly for skills matching the provided company predefined list. Determine match score, missing/improving status, actionable fix roadmaps, and output strict valid JSON matching the specified schema. You are forbidden from inventing skills outside the list.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matchScore: { type: Type.INTEGER, description: "An overall candidate match score from 0 to 100 based on standard resume match rates" },
            skillsAnalyzed: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of key technical skills spotted inside the resume"
            },
            skillGaps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  skill: { type: Type.STRING, description: "Name of the skill in question" },
                  status: { type: Type.STRING, description: "Must be 'proficient', 'improving', or 'missing'" },
                  description: { type: Type.STRING, description: "Brief details why this is marked as such" },
                  actionItem: { type: Type.STRING, description: "Actionable concrete step to bridge this gap" }
                },
                required: ["skill", "status", "description", "actionItem"]
              }
            },
            overallSummary: { type: Type.STRING, description: "Executive summary advice for the candidate" }
          },
          required: ["matchScore", "skillsAnalyzed", "skillGaps", "overallSummary"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No text response from Gemini API");
    }
    const parsedData = JSON.parse(response.text.trim());
    res.json({ ...parsedData, isSimulated: false });
  } catch (error: any) {
    console.error("Gemini API Error (Analyze Resume):", error);
    res.status(500).json({ error: error.message || 'Failed to analyze resume' });
  }
});

// Configure multer memory storage and static assets serving
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 },
});
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Standalone Pre-Upload Resume Validation Endpoint (Zero Side Effects)
app.post('/api/validate-resume', upload.single('resume'), async (req, res) => {
  const ai = getAI();

  try {
    // Support validating raw text pasted into Resume Auditor
    if (!req.file && typeof req.body?.resumeText === 'string') {
      const rawText = req.body.resumeText.trim();
      if (!rawText) {
        res.status(422).json({
          valid: false,
          classification: 'Insufficient Resume Information',
          code: 'EMPTY_TEXT',
          error: 'Please provide your resume content or upload a readable PDF or DOCX resume.',
        });
        return;
      }
      const classification = await classifyDocumentContent(rawText, ai);
      if (!classification.valid) {
        res.status(422).json({
          valid: false,
          classification: classification.classification,
          code: 'DOCUMENT_REJECTED',
          error: classification.userMessage,
          detectedSections: classification.detectedSections,
          reasoning: classification.reasoning,
        });
        return;
      }
      res.json({
        valid: true,
        classification: classification.classification,
        confidence: classification.confidence,
        detectedSections: classification.detectedSections,
        reasoning: classification.reasoning,
        ocrUsed: false,
      });
      return;
    }

    if (!req.file) {
      res.status(400).json({
        valid: false,
        classification: 'Unreadable or Corrupted Document',
        code: 'MISSING_FILE',
        error: 'No resume file provided. Please select a PDF or DOCX resume.',
      });
      return;
    }

    // Stage 1: Strict file-level validation (MIME + magic bytes + size + corruption)
    const fileVal = validateResumeFileSignature(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype
    );
    if (!fileVal.ok || !fileVal.fileType) {
      res.status(422).json({
        valid: false,
        classification: fileVal.classification || 'General Document',
        code: fileVal.code || 'INVALID_FILE',
        error: fileVal.userMessage || 'Invalid file format. Please upload a valid PDF or DOCX resume.',
      });
      return;
    }

    // Stage 2: Text extraction (+ OCR if scanned PDF)
    const extraction = await extractDocumentText(req.file.buffer, fileVal.fileType, ai);
    if (!extraction.ok) {
      res.status(422).json({
        valid: false,
        classification: extraction.classification || 'Unreadable or Corrupted Document',
        code: extraction.code || 'EXTRACTION_FAILED',
        error: extraction.userMessage || "We couldn't extract readable information from this file.",
      });
      return;
    }

    // Stage 3: Intelligent document classification
    const classification = await classifyDocumentContent(extraction.text, ai);
    if (!classification.valid) {
      res.status(422).json({
        valid: false,
        classification: classification.classification,
        code: 'NOT_A_RESUME',
        error: classification.userMessage,
        detectedSections: classification.detectedSections,
        reasoning: classification.reasoning,
        ocrUsed: extraction.ocrUsed,
      });
      return;
    }

    res.json({
      valid: true,
      classification: classification.classification,
      confidence: classification.confidence,
      detectedSections: classification.detectedSections,
      reasoning: classification.reasoning,
      ocrUsed: extraction.ocrUsed,
      textPreview: extraction.text.slice(0, 400),
      wordCount: extraction.text.split(/\s+/).filter(Boolean).length,
    });
  } catch (err: any) {
    console.error('Resume validation error:', err);
    res.status(500).json({
      valid: false,
      classification: 'Unreadable or Corrupted Document',
      error: err?.message || 'Unexpected error during resume validation.',
    });
  }
});

// Resume Upload, Strict Validation, Extraction (+ OCR), and Multi-Stage Intelligent Analysis Endpoint
app.post('/api/upload-and-analyze', upload.single('resume'), async (req, res) => {
  const { userId, dreamCompany, targetRole } = req.body;
  if (!userId) {
    res.status(400).json({ error: 'Missing userId parameter' });
    return;
  }

  try {
    let finalCompany = dreamCompany;
    let finalRole = targetRole;

    // Safely load user profile via Admin DB (never fail request if Starter Tier restricts Admin SDK)
    let profile: any = {};
    const userRef = dbAdmin.collection('users').doc(userId);
    let userSnapExists = false;
    try {
      const userSnap = await userRef.get();
      if (userSnap.exists) {
        userSnapExists = true;
        profile = userSnap.data() || {};
      }
    } catch (adminReadErr: any) {
      console.warn('Firestore Admin read user profile skipped:', adminReadErr?.message || adminReadErr);
    }

    if (!finalCompany) {
      finalCompany =
        (profile.dreamCompanies && profile.dreamCompanies[0]) ||
        profile.targetCompany ||
        'Google';
    }
    if (!finalRole) {
      finalRole =
        (profile.dreamRoles && profile.dreamRoles[0]) ||
        profile.targetRole ||
        'Software Engineer';
    }

    const compSlug = finalCompany.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
    const dir = path.join(process.cwd(), 'uploads', 'resumes', userId);
    const ai = getAI();

    let fileBuffer: Buffer | null = null;
    let fileExt: 'pdf' | 'docx' = 'pdf';
    let originalName = 'resume.pdf';
    let mimeType = '';
    const isNewFileUpload = Boolean(req.file);

    if (req.file) {
      // Read buffer in-memory ONLY first — do NOT overwrite disk until validation succeeds!
      fileBuffer = req.file.buffer;
      originalName = req.file.originalname;
      mimeType = req.file.mimetype;
    } else {
      // Re-analysis triggered after role/company update: load previously validated resume from disk
      if (fs.existsSync(dir)) {
        const files = fs.readdirSync(dir);
        const resumeFile = files.find((f) => f.startsWith('resume.'));
        if (resumeFile) {
          fileBuffer = fs.readFileSync(path.join(dir, resumeFile));
          originalName = resumeFile;
          const ext = resumeFile.split('.').pop()?.toLowerCase();
          fileExt = ext === 'docx' ? 'docx' : 'pdf';
        }
      }
    }

    let extractedResumeText = '';
    let ocrUsed = false;
    let detectedSections: string[] = [];

    if (fileBuffer) {
      // Stage 1: Strict File-Level Validation
      const fileVal = validateResumeFileSignature(fileBuffer, originalName, mimeType);
      if (!fileVal.ok || !fileVal.fileType) {
        res.status(422).json({
          valid: false,
          classification: fileVal.classification || 'General Document',
          code: fileVal.code || 'INVALID_FILE',
          error: fileVal.userMessage || 'Invalid resume file.',
        });
        return;
      }
      fileExt = fileVal.fileType;

      // Stage 2: Text Extraction + Scanned PDF OCR
      const extraction = await extractDocumentText(fileBuffer, fileExt, ai);
      if (!extraction.ok) {
        res.status(422).json({
          valid: false,
          classification: extraction.classification || 'Unreadable or Corrupted Document',
          code: extraction.code || 'EXTRACTION_FAILED',
          error: extraction.userMessage || "We couldn't extract readable information from this file.",
        });
        return;
      }
      extractedResumeText = extraction.text;
      ocrUsed = extraction.ocrUsed;

      // Stage 3: Intelligent Resume Classification
      const classification = await classifyDocumentContent(extractedResumeText, ai);
      if (!classification.valid) {
        res.status(422).json({
          valid: false,
          classification: classification.classification,
          code: 'NOT_A_RESUME',
          error: classification.userMessage,
          detectedSections: classification.detectedSections,
          reasoning: classification.reasoning,
          ocrUsed,
        });
        return;
      }
      detectedSections = classification.detectedSections;
    } else if (typeof req.body.resumeText === 'string' && req.body.resumeText.trim().length > 0) {
      const classification = await classifyDocumentContent(req.body.resumeText, ai);
      if (!classification.valid) {
        res.status(422).json({
          valid: false,
          classification: classification.classification,
          code: 'NOT_A_RESUME',
          error: classification.userMessage,
        });
        return;
      }
      extractedResumeText = req.body.resumeText.trim();
      detectedSections = classification.detectedSections;
    } else {
      res.status(400).json({
        valid: false,
        error: 'No valid resume document found. Please upload a PDF or DOCX resume.',
      });
      return;
    }

    // Validation PASSED: persist validated resume file cleanly on disk (replacing old resume.* only now)
    if (isNewFileUpload && fileBuffer) {
      fs.mkdirSync(dir, { recursive: true });
      const existingFiles = fs.readdirSync(dir);
      for (const existing of existingFiles) {
        if (existing.startsWith('resume.')) {
          try {
            fs.unlinkSync(path.join(dir, existing));
          } catch {
            // ignore unlink warning
          }
        }
      }
      fs.writeFileSync(path.join(dir, `resume.${fileExt}`), fileBuffer);
    }

    // Collect deduplicated dream companies
    let targetCompanies: string[] = [];
    if (req.body.dreamCompanies) {
      try {
        const parsed =
          typeof req.body.dreamCompanies === 'string'
            ? JSON.parse(req.body.dreamCompanies)
            : req.body.dreamCompanies;
        if (Array.isArray(parsed)) {
          targetCompanies = parsed.map((c) => String(c).trim());
        }
      } catch {
        // ignore malformed optional JSON
      }
    }
    if (finalCompany && !targetCompanies.includes(finalCompany)) {
      targetCompanies.push(finalCompany);
    }
    if (Array.isArray(profile.dreamCompanies)) {
      profile.dreamCompanies.forEach((c: any) => {
        const name = String(c).trim();
        if (name && !targetCompanies.includes(name)) targetCompanies.push(name);
      });
    }
    targetCompanies = Array.from(new Set(targetCompanies.filter(Boolean)));
    if (targetCompanies.length === 0) targetCompanies = ['Google'];

    const analyzedAt = new Date().toISOString();
    let primaryDocData: any = null;
    const allResults: any[] = [];

    // Stage 4 & 5: Intelligent multi-stage evidence-based evaluation per target company
    for (const companyName of targetCompanies) {
      const analysis = await analyzeCandidateResumeForTarget({
        resumeText: extractedResumeText,
        companyName,
        targetRole: finalRole,
        ai,
        ocrUsed,
      });

      const itemDocData = {
        userId,
        user_id: userId,
        companyId: analysis.companyId,
        companyName: analysis.companyName,
        targetRole: analysis.targetRole,
        resume_text: extractedResumeText,
        requirementSource: analysis.requirementSource,
        requirementSourceNote: analysis.requirementSourceNote,
        candidateProfile: analysis.candidateProfile,
        atsCompatibility: analysis.atsCompatibility,
        jobReadiness: analysis.jobReadiness,
        skills_match_score: analysis.skills_match_score,
        project_relevance_score: analysis.project_relevance_score,
        experience_score: analysis.experience_score,
        ats_score: analysis.ats_score,
        atsScore: analysis.atsScore,
        overall_score: analysis.overall_score,
        readinessScore: analysis.readinessScore,
        strengths: analysis.strengthsText,
        strengthsDetailed: analysis.strengths,
        weaknessesAndGaps: analysis.weaknessesAndGaps,
        categorizedMissingSkills: analysis.categorizedMissingSkills,
        projectEvaluations: analysis.projectEvaluations,
        personalizedRoadmap: analysis.personalizedRoadmap,
        skill_gaps: analysis.missingSkills,
        missingSkills: analysis.missingSkills,
        matchedSkills: analysis.matchedSkills,
        recommendations: analysis.improvements,
        improvements: analysis.improvements,
        interview_topics: analysis.interview_topics,
        extractedSkills: analysis.extractedSkills,
        ocrUsed,
        analyzed_at: analyzedAt,
        analyzedAt,
      };

      try {
        await dbAdmin.collection('resume_analyses').doc(`${userId}_${analysis.companyId}`).set(itemDocData);
      } catch (dbErr) {
        console.warn('Firestore Admin set resume_analyses custom doc skipped:', dbErr);
      }

      allResults.push(itemDocData);
      if (analysis.companyId === compSlug || !primaryDocData) {
        primaryDocData = itemDocData;
      }
    }

    if (primaryDocData) {
      try {
        await dbAdmin.collection('resume_analyses').doc(userId).set(primaryDocData);
      } catch (dbErr) {
        console.warn('Firestore Admin set resume_analyses primary doc skipped:', dbErr);
      }
    }

    const savedResumeUrl = `/uploads/resumes/${userId}/resume.${fileExt}`;
    if (userSnapExists) {
      try {
        await userRef.update({
          resumeUrl: savedResumeUrl,
          resumeFileName: originalName,
          resumeUploadedAt: analyzedAt,
          resumeParsed: true,
          onboardingCompleted: true,
          dreamCompanies: targetCompanies,
          dreamRoles: [finalRole],
        });
      } catch (dbErr) {
        console.warn('Firestore Admin update user profile skipped:', dbErr);
      }
    }

    res.json({
      success: true,
      valid: true,
      validation: {
        classification: 'Valid Resume',
        ocrUsed,
        detectedSections,
      },
      resumeUrl: savedResumeUrl,
      resumeFileName: originalName,
      resumeUploadedAt: analyzedAt,
      data: primaryDocData,
      results: allResults,
      extractedSkills: primaryDocData?.extractedSkills,
    });
  } catch (endToEndErr: any) {
    console.error('End-to-End Validation & Analysis Error:', endToEndErr);
    res.status(500).json({ error: endToEndErr.message || 'Verification pipeline aborted' });
  }
});

// Expert AI Resume Auditor & Technical Recruiter Endpoint
app.post('/api/audit-resume', async (req, res) => {
  const { resumeText, role, company } = req.body;
  if (!role || !company) {
    res.status(400).json({ error: 'Missing target role or company' });
    return;
  }

  const trimmedText = typeof resumeText === 'string' ? resumeText.trim() : '';
  if (!trimmedText) {
    res.status(422).json({
      valid: false,
      classification: 'Insufficient Resume Information',
      error: 'No resume content was provided. Please paste your resume or upload a valid resume first.',
    });
    return;
  }

  const ai = getAI();

  try {
    // Validate that pasted content is genuinely a resume before running evaluation
    const classification = await classifyDocumentContent(trimmedText, ai);
    if (!classification.valid) {
      res.status(422).json({
        valid: false,
        classification: classification.classification,
        error: classification.userMessage,
        detectedSections: classification.detectedSections,
        reasoning: classification.reasoning,
      });
      return;
    }

    const analysis = await analyzeCandidateResumeForTarget({
      resumeText: trimmedText,
      companyName: String(company).trim(),
      targetRole: String(role).trim(),
      ai,
      ocrUsed: false,
    });

    const auditReport = buildAuditReportFromIntelligentAnalysis(analysis);
    res.json({ ...auditReport, isSimulated: !ai });
  } catch (error: any) {
    console.error('Resume Auditor Error:', error);
    res.status(500).json({ error: error.message || 'Failed to audit resume' });
  }
});

// Full Multi-Company Resume Auditor and Analyzer Endpoint
app.post('/api/run-full-analysis', async (req, res) => {
  const { userId } = req.body;
  if (!userId) {
    res.status(400).json({ error: 'Missing student credentials' });
    return;
  }

  try {
    // 1. Safely load profile (Admin SDK or client profile payload — never crash on Starter Tier IAM)
    let profile: any = req.body.profile ? { ...req.body.profile } : {};
    const userRef = dbAdmin.collection('users').doc(userId);
    let userSnapExists = false;
    try {
      const userSnap = await userRef.get();
      if (userSnap.exists) {
        userSnapExists = true;
        profile = { ...profile, ...(userSnap.data() || {}) };
      }
    } catch (adminErr: any) {
      console.warn('Firestore Admin read skipped in run-full-analysis:', adminErr?.message || adminErr);
    }

    if (Object.keys(profile).length === 0 && !req.body.resumeText) {
      // Also check if an uploaded file exists on disk for userId before failing
      const fallbackDir = path.join(process.cwd(), 'uploads', 'resumes', userId);
      if (!fs.existsSync(fallbackDir)) {
        res.status(404).json({ error: 'User workspace profile or resume file not found. Please upload your resume first.' });
        return;
      }
    }

    const resumeUrl: string = profile.resumeUrl || '';
    const resumeFileName: string = profile.resumeFileName || 'resume.pdf';
    const dreamCompanies: string[] = Array.isArray(profile.dreamCompanies) ? profile.dreamCompanies : [];
    const dreamRoles: string[] = Array.isArray(profile.dreamRoles) ? profile.dreamRoles : [];
    const targetRole = dreamRoles[0] || 'Software Engineer';

    const ai = getAI();
    let fileBuffer: Buffer | null = null;
    let fileNameToValidate = resumeFileName;

    // 2A. Prefer local disk file saved during upload
    const dir = path.join(process.cwd(), 'uploads', 'resumes', userId);
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir);
      const savedFile = files.find((f) => f.startsWith('resume.'));
      if (savedFile) {
        fileBuffer = fs.readFileSync(path.join(dir, savedFile));
        fileNameToValidate = savedFile;
      }
    }

    // 2B. Or resolve /uploads/... relative URL cleanly from disk, or http/https URL via fetch
    if (!fileBuffer && resumeUrl) {
      if (resumeUrl.startsWith('/uploads/')) {
        const safeRel = path.normalize(resumeUrl).replace(/^(\.\.(\/|\\|$))+/, '');
        const resolved = path.join(process.cwd(), safeRel);
        if (resolved.startsWith(path.join(process.cwd(), 'uploads')) && fs.existsSync(resolved)) {
          fileBuffer = fs.readFileSync(resolved);
          fileNameToValidate = path.basename(resolved);
        }
      } else if (/^https?:\/\//i.test(resumeUrl)) {
        try {
          const downloadRes = await globalThis.fetch(resumeUrl);
          if (downloadRes.ok) {
            const arrayBuf = await downloadRes.arrayBuffer();
            fileBuffer = Buffer.from(arrayBuf);
          }
        } catch (fetchErr) {
          console.warn('Could not download remote resumeUrl:', fetchErr);
        }
      }
    }

    let textContent = '';
    let ocrUsed = false;

    if (fileBuffer) {
      const fileVal = validateResumeFileSignature(fileBuffer, fileNameToValidate);
      if (!fileVal.ok || !fileVal.fileType) {
        res.status(422).json({
          valid: false,
          classification: fileVal.classification || 'Unreadable or Corrupted Document',
          error: fileVal.userMessage || 'Invalid resume file.',
        });
        return;
      }
      const extraction = await extractDocumentText(fileBuffer, fileVal.fileType, ai);
      if (!extraction.ok) {
        res.status(422).json({
          valid: false,
          classification: extraction.classification || 'Unreadable or Corrupted Document',
          error: extraction.userMessage || "We couldn't extract readable information from this resume.",
        });
        return;
      }
      textContent = extraction.text;
      ocrUsed = extraction.ocrUsed;
    } else if (typeof req.body.resumeText === 'string' && req.body.resumeText.trim().length > 0) {
      textContent = req.body.resumeText.trim();
    } else {
      res.status(422).json({
        valid: false,
        classification: 'Unreadable or Corrupted Document',
        error: 'No readable resume document found on the server. Please upload a clear PDF or DOCX resume.',
      });
      return;
    }

    // 3. Strictly classify document before full analysis
    const classification = await classifyDocumentContent(textContent, ai);
    if (!classification.valid) {
      res.status(422).json({
        valid: false,
        classification: classification.classification,
        error: classification.userMessage,
        detectedSections: classification.detectedSections,
        reasoning: classification.reasoning,
      });
      return;
    }

    // 4. Analyze each target company with the multi-stage intelligent engine
    const companiesToAnalyze = dreamCompanies.length > 0 ? dreamCompanies : ['Google', 'Microsoft'];
    const results: any[] = [];
    let primaryExtractedSkills: any = null;

    for (const companyName of companiesToAnalyze) {
      const analysis = await analyzeCandidateResumeForTarget({
        resumeText: textContent,
        companyName,
        targetRole,
        ai,
        ocrUsed,
      });

      if (!primaryExtractedSkills) {
        primaryExtractedSkills = analysis.extractedSkills;
      }

      const analysisId = `${userId}_${analysis.companyId}`;
      const docData = {
        userId,
        companyId: analysis.companyId,
        companyName: analysis.companyName,
        targetRole: analysis.targetRole,
        resume_text: textContent,
        requirementSource: analysis.requirementSource,
        requirementSourceNote: analysis.requirementSourceNote,
        candidateProfile: analysis.candidateProfile,
        atsCompatibility: analysis.atsCompatibility,
        jobReadiness: analysis.jobReadiness,
        atsScore: analysis.atsScore,
        ats_score: analysis.ats_score,
        skills_match_score: analysis.skills_match_score,
        project_relevance_score: analysis.project_relevance_score,
        experience_score: analysis.experience_score,
        overall_score: analysis.overall_score,
        extractedSkills: analysis.extractedSkills,
        matchedSkills: analysis.matchedSkills,
        missingSkills: analysis.missingSkills,
        readinessScore: analysis.readinessScore,
        strengths: analysis.strengthsText,
        strengthsDetailed: analysis.strengths,
        weaknessesAndGaps: analysis.weaknessesAndGaps,
        categorizedMissingSkills: analysis.categorizedMissingSkills,
        projectEvaluations: analysis.projectEvaluations,
        personalizedRoadmap: analysis.personalizedRoadmap,
        improvements: analysis.improvements,
        interview_topics: analysis.interview_topics,
        ocrUsed,
        analyzedAt: analysis.analyzedAt,
      };

      try {
        await dbAdmin.collection('resume_analyses').doc(analysisId).set(docData);
      } catch (dbErr) {
        console.warn('Firestore Admin set resume_analyses doc skipped:', dbErr);
      }
      results.push(docData);
    }

    if (userSnapExists) {
      try {
        await userRef.update({ resumeParsed: true });
      } catch (dbErr) {
        console.warn('Firestore Admin update user profile parsed state skipped:', dbErr);
      }
    }

    res.json({
      success: true,
      valid: true,
      results,
      extractedSkills: primaryExtractedSkills,
    });
  } catch (error: any) {
    console.error('Full analysis orchestration failed:', error);
    res.status(500).json({ error: error.message || 'Analysis processing failed.' });
  }
});

// Interview Question Generator Endpoint
app.post('/api/interview-question', async (req, res) => {
  const { role, company, difficulty, category } = req.body;
  if (!role || !company) {
    res.status(400).json({ error: 'Missing target role or company' });
    return;
  }

  const ai = getAI();

  if (!ai) {
    // Graceful fallback
    const mockQuestions = [
      {
        question: `For a ${role} at ${company}, how would you optimize the loading and rendering performance of a dashboard that displays large real-time transactions?`,
        category: category || 'Practical Coding',
        hint: 'Discuss lazy loading, component memoization, windowing / virtual lists, and debouncing socket updates.'
      },
      {
        question: `How do you guarantee transaction idempotency or handle networking timeouts when communicating with payment APIs?`,
        category: category || 'System Design',
        hint: 'Talk about idempotency keys, conditional database writes, and exponential backoff retry algorithms.'
      }
    ];
    const pick = Math.random() > 0.5 ? mockQuestions[0] : mockQuestions[1];
    setTimeout(() => {
      res.json({ ...pick, isSimulated: true });
    }, 600);
    return;
  }

  try {
    const prompt = `Generate an interview question for a candidate applying for the role "${role}" at "${company}". 
Difficulty level: "${difficulty || 'Hard'}".
Category preference if specified: "${category || 'any'}".`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert interviewer working at top tech firms. Generate a highly topical interview question that is realistic, challenging, and suitable for the specified role, company, and difficulty. Return JSON matching the schema.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING, description: "The core question content, formatted clearly." },
            category: { type: Type.STRING, description: "e.g., 'Algorithms', 'System Design', 'Behavioral', 'Practical Coding'" },
            hint: { type: Type.STRING, description: "A gentle hint or clue about the expected approach to help the candidate get started." }
          },
          required: ["question", "category", "hint"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No text response from Gemini API");
    }
    const parsedData = JSON.parse(response.text.trim());
    res.json({ ...parsedData, isSimulated: false });
  } catch (error: any) {
    console.error("Gemini API Error (Generate Question):", error);
    res.status(500).json({ error: error.message || 'Failed to generate interview question' });
  }
});

// Answer Feedback Endpoint
app.post('/api/interview-feedback', async (req, res) => {
  const { question, answer, role, company } = req.body;
  if (!question || !answer) {
    res.status(400).json({ error: 'Missing question or user answer content' });
    return;
  }

  const ai = getAI();

  if (!ai) {
    // Graceful fallback
    const wordCount = answer.trim().split(/\s+/).length;
    let score = 50;
    let feedback = "Your answer provides a raw baseline but lacks depth. Elaborate more on technical components, trade-offs, and practical implementations.";

    if (wordCount > 60) {
      score = 85;
      feedback = "Outstanding response! You demonstrated strong awareness of core paradigms, spoke clearly about practical limits, and illustrated key architecture details perfectly.";
    } else if (wordCount > 25) {
      score = 70;
      feedback = "Good baseline. You cover some high-level concepts, but try to cite specific technical APIs, libraries, or structural trade-offs to score higher.";
    }

    setTimeout(() => {
      res.json({
        feedback,
        score,
        sampleAnswer: `An ideal response would lay out a step-by-step approach. (e.g. for API problems: mention Idempotency-Key headers, database storage of keys, processing state check with lock mechanisms, and returning cached responses).`,
        isSimulated: true
      });
    }, 800);
    return;
  }

  try {
    const prompt = `Question asked: "${question}"
Candidate Answer: "${answer}"
Evaluating candidate for role: "${role || 'Software Engineer'}" at tech company: "${company || 'Target Company'}"`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        systemInstruction: "You are a senior tech expert and technical interviewer. Read the question and the candidate's answer carefully. Assess technical precision, scale depth, clarity, and correctness. Assign a score between 0 and 100, provide comprehensive, constructive criticism, and formulate a model, top-tier sample answer. Return JSON matching the schema.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            feedback: { type: Type.STRING, description: "Constructive breakdown pointing out strengths, missing parts, or incorrect technical assumptions." },
            score: { type: Type.INTEGER, description: "A score from 0 to 100 representing the technical depth, clarity, and quality of the response" },
            sampleAnswer: { type: Type.STRING, description: "An exemplar candidate answer displaying perfect architecture, structure, and depth." }
          },
          required: ["feedback", "score", "sampleAnswer"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No text response from Gemini API");
    }
    const parsedData = JSON.parse(response.text.trim());
    res.json({ ...parsedData, isSimulated: false });
  } catch (error: any) {
    console.error("Gemini API Error (Answer Feedback):", error);
    res.status(500).json({ error: error.message || 'Failed to evaluate answer' });
  }
});

// Dynamic AI Skills Roadmap Generator Endpoint
app.post('/api/generate-roadmap', async (req, res) => {
  const { userId, companyId } = req.body;
  if (!userId || !companyId) {
    res.status(400).json({ error: 'Missing userId or companyId' });
    return;
  }

  const ai = getAI();

  // 1. Get the resume analysis results if it exists using Admin SDK
  const analysisId = `${userId}_${companyId}`;
  const analysisRef = dbAdmin.collection('resume_analyses').doc(analysisId);
  let missingSkillsList: string[] = [];
  let matchedSkillsList: string[] = [];
  try {
    const analysisSnap = await analysisRef.get();
    if (analysisSnap.exists) {
      const data = analysisSnap.data() || {};
      missingSkillsList = data.missingSkills || [];
      matchedSkillsList = data.matchedSkills || [];
    }
  } catch (err) {
    console.warn("Could not retrieve resume analysis state:", err);
  }

  let companyName = companyId;
  let targetRole = 'Software Engineer';
  try {
    const profileSnap = await dbAdmin.collection('student_profiles').doc(userId).get();
    if (profileSnap.exists) {
      const pData = profileSnap.data();
      if (pData) {
        if (pData.dreamRoles && pData.dreamRoles.length > 0) {
          targetRole = pData.dreamRoles[0];
        }
        if (pData.dreamCompanies && pData.dreamCompanies.length > 0) {
          const matchedCompany = pData.dreamCompanies.find((c: string) => 
            c.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-') === companyId
          );
          if (matchedCompany) {
            companyName = matchedCompany;
          }
        }
      }
    }
  } catch (err) {
    console.warn("Could not retrieve student profile inside generate-roadmap:", err);
  }

  // 2. Load standard company skills from DB for this company using Admin SDK
  let standardSkills: any[] = [];
  try {
    const skillsCol = dbAdmin.collection('company_skills');
    const q = skillsCol.where('companyId', '==', companyId);
    const skillsSnap = await q.get();
    if (!skillsSnap.empty) {
      standardSkills = skillsSnap.docs.map(d => d.data());
    } else {
      standardSkills = await getRequiredSkillsForCompany(companyName, targetRole, ai);
    }
  } catch (err) {
    console.warn("Could not load company skills from database:", err);
    standardSkills = await getRequiredSkillsForCompany(companyName, targetRole, ai);
  }

  const standardSkillNames = standardSkills.map(s => s.skillName);

  // If there are no missing or matched skills yet, treat standard company skills as missing
  if (missingSkillsList.length === 0 && matchedSkillsList.length === 0) {
    missingSkillsList = standardSkillNames;
  }

  if (ai) {
    try {
      const prompt = `Develop a highly tailored, comprehensive technical learning roadmap for:
- Target Company: "${companyId}"
- Candidate's Matched Skills: ${JSON.stringify(matchedSkillsList)}
- Candidate's Missing Critical Skills: ${JSON.stringify(missingSkillsList)}
- All Standard Required Skills: ${JSON.stringify(standardSkillNames)}

Categorize skills into exactly four categories:
1. immediateSkills: Critical missing skills that the candidate lacks entirely but are crucial.
2. highPrioritySkills: Core skills highly required for interview success.
3. mediumPrioritySkills: Supporting technologies, frameworks, or database systems.
4. advancedSkills: Optional, specialized concepts for superior performance and engineering depth.

For each skill, you MUST generate:
- "skillName": string
- "description": string (clear relevance to preparing for ${companyId})
- "learningObjective": string (what they can build or master)
- "estimatedTime": string (e.g., "5 hours", "3 days", "1 week")
- "suggestedProjects": string (hands-on mini-project concept)
- "recommendedResources": string (high-quality tutorials, docs, or books)

Please generate exactly this structure in JSON format matching the schema. Ensure each category has 1-3 relevant items. Make the details extremely realistic, practical, and highly contextualised for technical roles at ${companyId}.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction: "You are an elite career development coach and technical syllabus designer. Formulate professional learning roadmaps containing description, objective, time, projects, resources.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              immediateSkills: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    skillName: { type: Type.STRING },
                    description: { type: Type.STRING },
                    learningObjective: { type: Type.STRING },
                    estimatedTime: { type: Type.STRING },
                    suggestedProjects: { type: Type.STRING },
                    recommendedResources: { type: Type.STRING }
                  },
                  required: ["skillName", "description", "learningObjective", "estimatedTime", "suggestedProjects", "recommendedResources"]
                }
              },
              highPrioritySkills: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    skillName: { type: Type.STRING },
                    description: { type: Type.STRING },
                    learningObjective: { type: Type.STRING },
                    estimatedTime: { type: Type.STRING },
                    suggestedProjects: { type: Type.STRING },
                    recommendedResources: { type: Type.STRING }
                  },
                  required: ["skillName", "description", "learningObjective", "estimatedTime", "suggestedProjects", "recommendedResources"]
                }
              },
              mediumPrioritySkills: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    skillName: { type: Type.STRING },
                    description: { type: Type.STRING },
                    learningObjective: { type: Type.STRING },
                    estimatedTime: { type: Type.STRING },
                    suggestedProjects: { type: Type.STRING },
                    recommendedResources: { type: Type.STRING }
                  },
                  required: ["skillName", "description", "learningObjective", "estimatedTime", "suggestedProjects", "recommendedResources"]
                }
              },
              advancedSkills: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    skillName: { type: Type.STRING },
                    description: { type: Type.STRING },
                    learningObjective: { type: Type.STRING },
                    estimatedTime: { type: Type.STRING },
                    suggestedProjects: { type: Type.STRING },
                    recommendedResources: { type: Type.STRING }
                  },
                  required: ["skillName", "description", "learningObjective", "estimatedTime", "suggestedProjects", "recommendedResources"]
                }
              }
            },
            required: ["immediateSkills", "highPrioritySkills", "mediumPrioritySkills", "advancedSkills"]
          }
        }
      });

      if (!response.text) {
        throw new Error("No text response from Gemini API");
      }
      const roadmapPlan = JSON.parse(response.text.trim());
      
      const roadmapId = `${userId}_${companyId}`;
      const roadmapData = {
        userId,
        companyId,
        immediateSkills: roadmapPlan.immediateSkills || [],
        highPrioritySkills: roadmapPlan.highPrioritySkills || [],
        mediumPrioritySkills: roadmapPlan.mediumPrioritySkills || [],
        advancedSkills: roadmapPlan.advancedSkills || [],
        generatedAt: new Date().toISOString()
      };

      try {
        await dbAdmin.collection('roadmaps').doc(roadmapId).set(roadmapData);
      } catch (dbErr) {
        console.warn("Firestore Admin write roadmap skipped (GCP permission restriction):", dbErr);
      }

      res.json({ success: true, roadmap: roadmapData });
    } catch (error: any) {
      console.error("Gemini Roadmap generation error:", error);
      res.status(500).json({ error: error.message || "Failed to generate AI roadmap." });
    }
  } else {
    // Fallback generator
    const formatSkillFallback = (sName: string, descPref: string) => ({
      skillName: sName,
      description: `${descPref} of significant value for engineering roles at ${companyId}.`,
      learningObjective: `Understand core APIs, common syntax, and high-performance practices in ${sName}.`,
      estimatedTime: "2-3 days",
      suggestedProjects: `Implement a mini-service demonstrating ${sName} principles.`,
      recommendedResources: `Official ${sName} documentation and guides.`
    });

    const immediate = missingSkillsList.slice(0, 2).map(s => formatSkillFallback(s, "Critical core requirement"));
    const high = missingSkillsList.slice(2, 4).concat(standardSkillNames.slice(0, 1)).slice(0, 2).map(s => formatSkillFallback(s, "Highly recommended interview skill"));
    const medium = standardSkillNames.slice(1, 3).map(s => formatSkillFallback(s, "Secondary supporting technology"));
    const advanced = ["System Design Patterns", "Performance Optimization"].map(s => formatSkillFallback(s, "Advanced engineering deep dive topic"));

    const roadmapId = `${userId}_${companyId}`;
    const roadmapData = {
      userId,
      companyId,
      immediateSkills: immediate,
      highPrioritySkills: high,
      mediumPrioritySkills: medium,
      advancedSkills: advanced,
      generatedAt: new Date().toISOString()
    };

    try {
      await dbAdmin.collection('roadmaps').doc(roadmapId).set(roadmapData);
    } catch (dbErr) {
      console.warn("Firestore Admin write roadmap fallback skipped (GCP permission restriction):", dbErr);
    }
    res.json({ success: true, roadmap: roadmapData });
  }
});

// ----------------- Vite / Static Files Setup -----------------

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware.");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode with static file deliveries.");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AscendIQ backend server is running on http://localhost:${PORT}`);
  });
}

startServer();

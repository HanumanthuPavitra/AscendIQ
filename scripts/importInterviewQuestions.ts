import { initializeApp as initClientApp, getApps as getClientApps } from 'firebase/app';
import { initializeFirestore, doc as clientDoc, getDoc as clientGetDoc, setDoc as clientSetDoc } from 'firebase/firestore';
import fs from "fs";
import path from "path";

// Load configuration
const configPath = "./firebase-applet-config.json";
if (!fs.existsSync(configPath)) {
  console.error("Error: firebase-applet-config.json not found!");
  process.exit(1);
}

const firebaseConfig = JSON.parse(fs.readFileSync(configPath, "utf-8"));

// Standard supported categories
const CATEGORIES = [
  'DSA',
  'System Design',
  'Operating Systems',
  'DBMS',
  'Networking',
  'OOPs',
  'Programming Languages',
  'Cloud',
  'Security',
  'Frontend',
  'Backend',
  'Behavioral',
  'Aptitude',
  'Communication',
  'Domain Specific'
];

// Mapping raw heading keys to standard slugs and formal names
const COMPANY_MAP: Record<string, { id: string, name: string }> = {
  'google': { id: 'google', name: 'Google' },
  'microsoft': { id: 'microsoft', name: 'Microsoft' },
  'amazon': { id: 'amazon', name: 'Amazon' },
  'meta': { id: 'meta', name: 'Meta' },
  'apple': { id: 'apple', name: 'Apple' },
  'netflix': { id: 'netflix', name: 'Netflix' },
  'oracle': { id: 'oracle', name: 'Oracle' },
  'adobe': { id: 'adobe', name: 'Adobe' },
  'cisco': { id: 'cisco', name: 'Cisco' },
  'nvidia': { id: 'nvidia', name: 'NVIDIA' },
  'intel': { id: 'intel', name: 'Intel' },
  'qualcomm': { id: 'qualcomm', name: 'Qualcomm' },
  'paypal': { id: 'paypal', name: 'PayPal' },
  'salesforce': { id: 'salesforce', name: 'Salesforce' },
  'uber': { id: 'uber', name: 'Uber' },
  'atlassian': { id: 'atlassian', name: 'Atlassian' },
  'sap': { id: 'sap', name: 'SAP' },
  'vmware': { id: 'vmware', name: 'VMware' },
  'servicenow': { id: 'servicenow', name: 'ServiceNow' },
  'zoho': { id: 'zoho', name: 'Zoho' },
  'tcs': { id: 'tcs', name: 'TCS' },
  'infosys': { id: 'infosys', name: 'Infosys' },
  'wipro': { id: 'wipro', name: 'Wipro' },
  'hcltech': { id: 'hcltech', name: 'HCLTech' },
  'tech mahindra': { id: 'tech-mahindra', name: 'Tech Mahindra' },
  'tech-mahindra': { id: 'tech-mahindra', name: 'Tech Mahindra' },
  'accenture': { id: 'accenture', name: 'Accenture' },
  'cognizant': { id: 'cognizant', name: 'Cognizant' },
  'capgemini': { id: 'capgemini', name: 'Capgemini' },
  'ibm': { id: 'ibm', name: 'IBM' },
  'deloitte': { id: 'deloitte', name: 'Deloitte' },
  'pwc': { id: 'pwc', name: 'PwC' },
  'ey': { id: 'ey', name: 'EY' },
  'kpmg': { id: 'kpmg', name: 'KPMG' },
  'dxc technology': { id: 'dxc-technology', name: 'DXC Technology' },
  'dxc-technology': { id: 'dxc-technology', name: 'DXC Technology' },
  'ltimindtree': { id: 'ltimindtree', name: 'LTIMindtree' },
  'mphasis': { id: 'mphasis', name: 'Mphasis' },
  'hexaware': { id: 'hexaware', name: 'Hexaware' },
  'persistent systems': { id: 'persistent-systems', name: 'Persistent Systems' },
  'persistent-systems': { id: 'persistent-systems', name: 'Persistent Systems' },
  'virtusa': { id: 'virtusa', name: 'Virtusa' },
  'flipkart': { id: 'flipkart', name: 'Flipkart' },
  'swiggy': { id: 'swiggy', name: 'Swiggy' },
  'zomato': { id: 'zomato', name: 'Zomato' },
  'razorpay': { id: 'razorpay', name: 'Razorpay' },
  'phonepe': { id: 'phonepe', name: 'PhonePe' },
  'freshworks': { id: 'freshworks', name: 'Freshworks' },
  'meesho': { id: 'meesho', name: 'Meesho' },
  'cred': { id: 'cred', name: 'CRED' },
  'groww': { id: 'groww', name: 'Groww' },
  'myntra': { id: 'myntra', name: 'Myntra' },
  'birlasoft': { id: 'birlasoft', name: 'Birlasoft' }
};

interface ParsedQuestion {
  id: string;
  question: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
}

function detectCompanyFromHeader(line: string): string | null {
  const norm = line.toLowerCase();
  for (const [key, comp] of Object.entries(COMPANY_MAP)) {
    if (norm.includes(key) && (
      norm.includes('interview') || 
      norm.includes('company:') || 
      norm.includes('database') || 
      norm.includes('for persistent systems') || 
      norm.includes('most asked') ||
      norm.includes('questions:') ||
      norm.includes('questions database')
    )) {
      return comp.id;
    }
  }
  return null;
}

function detectCategoryFromHeading(line: string): string | null {
  const norm = line.toLowerCase();
  
  if (norm.includes('low-level design') || norm.includes('high-level design') || norm.includes('system design') || norm.includes('architecture') || norm.includes('lld') || norm.includes('hld')) return 'System Design';
  if (norm.includes('arrays') || norm.includes('strings') || norm.includes('string questions') || norm.includes('linked list') || norm.includes('stack') || norm.includes('queue') || norm.includes('trees') || norm.includes('heap') || norm.includes('graph') || norm.includes('recursion') || norm.includes('backtracking') || norm.includes('sorting') || norm.includes('searching') || norm.includes('algorithms') || norm.includes('dynamic programming') || norm.includes('trie') || norm.includes('dsa') || norm.includes('binary tree') || norm.includes('bst')) return 'DSA';
  if (norm.includes('programming language') || norm.includes('languages') || norm.includes('c / c++') || norm.includes('java interview') || norm.includes('python interview') || norm.includes('c programming') || norm.includes('basic programming') || norm.includes('java questions') || norm.includes('python questions')) return 'Programming Languages';
  if (norm.includes('dbms') || norm.includes('database') || norm.includes('sql') || norm.includes('queries') || norm.includes('query')) return 'DBMS';
  if (norm.includes('operating system') || norm.includes('os questions') || norm.includes('linux') || norm.includes('kernel') || norm.includes('system programming')) return 'Operating Systems';
  if (norm.includes('networking') || norm.includes('computer networks') || norm.includes('network') || norm.includes('dns') || norm.includes('tcp') || norm.includes('ip') || norm.includes('http')) return 'Networking';
  if (norm.includes('oop') || norm.includes('object-oriented') || norm.includes('object oriented')) return 'OOPs';
  if (norm.includes('cloud') || norm.includes('aws') || norm.includes('paas') || norm.includes('devops') || norm.includes('virtualization')) return 'Cloud';
  if (norm.includes('security') || norm.includes('cryptography') || norm.includes('cyber') || norm.includes('vulnerability') || norm.includes('phishing')) return 'Security';
  if (norm.includes('front')) return 'Frontend';
  if (norm.includes('back') || norm.includes('api') || norm.includes('server')) return 'Backend';
  if (norm.includes('behavioral') || norm.includes('hr round') || norm.includes('fit') || norm.includes('googliness') || norm.includes('leadership') || norm.includes('conflict') || norm.includes('personality') || norm.includes('about yourself') || norm.includes('hr & final round') || norm.includes('leadership principle') || norm.includes('bar raiser')) return 'Behavioral';
  if (norm.includes('aptitude') || norm.includes('puzzle') || norm.includes('logical') || norm.includes('math') || norm.includes('reasoning') || norm.includes('series')) return 'Aptitude';
  if (norm.includes('communication') || norm.includes('presentation') || norm.includes('explain') || norm.includes('introduce yourself') || norm.includes('communication & personality')) return 'Communication';
  
  return null;
}

function inferDifficulty(qText: string): 'Easy' | 'Medium' | 'Hard' {
  const norm = qText.toLowerCase();
  if (norm.includes('extremely advanced') || norm.includes('hard level') || norm.includes('lfu') || norm.includes('median of two') || norm.includes('alien dictionary') || norm.includes('trapping rain') || norm.includes('regex matching')) {
    return 'Hard';
  }
  if (norm.includes('basic') || norm.includes('easy level') || norm.includes('reverse a string') || norm.includes('palindrome') || norm.includes('factorial') || norm.includes('fibonacci')) {
    return 'Easy';
  }
  return 'Medium';
}

function inferTags(qText: string, category: string): string[] {
  const tagsSet = new Set<string>();
  const norm = qText.toLowerCase();
  
  tagsSet.add(category);
  
  if (norm.includes('string')) tagsSet.add('Strings');
  if (norm.includes('array')) tagsSet.add('Arrays');
  if (norm.includes('tree') || norm.includes('bst')) tagsSet.add('Trees');
  if (norm.includes('graph')) tagsSet.add('Graphs');
  if (norm.includes('linked list')) tagsSet.add('Linked Lists');
  if (norm.includes('process') || norm.includes('thread')) tagsSet.add('Operating Systems');
  if (norm.includes('index') || norm.includes('join')) tagsSet.add('Databases');
  if (norm.includes('network') || norm.includes('http')) tagsSet.add('Networking');
  if (norm.includes('dynamic programming') || norm.includes('dp')) tagsSet.add('Dynamic Programming');
  if (norm.includes('design') || norm.includes('architecture')) tagsSet.add('System Design');
  if (norm.includes('auth') || norm.includes('token')) tagsSet.add('Authentication');
  if (norm.includes('security') || norm.includes('crypt')) tagsSet.add('Security');
  if (norm.includes('react') || norm.includes('css')) tagsSet.add('Frontend');
  if (norm.includes('api') || norm.includes('sql')) tagsSet.add('Backend');
  
  if (tagsSet.size === 1) {
    tagsSet.add('Interview');
  }
  
  return Array.from(tagsSet);
}

function normalizeCompare(q: string): string {
  return q.toLowerCase().replace(/[^a-z0-9]/g, '').trim();
}

async function startImport() {
  const rawFilePath = "./scripts/interview_questions_source.txt";
  if (!fs.existsSync(rawFilePath)) {
    console.error(`Error: Source file ${rawFilePath} not found!`);
    console.log("Please make sure you have fully saved the raw questions document to scripts/interview_questions_source.txt first.");
    process.exit(1);
  }

  console.log(`[IMPORT] Parsing raw file: ${rawFilePath}...`);
  const rawText = fs.readFileSync(rawFilePath, "utf8");
  const lines = rawText.split("\n");

  const companyQuestionsMap: Record<string, ParsedQuestion[]> = {};
  
  let currentCompanyId: string | null = null;
  let currentCategory = "Domain Specific";
  
  let totalParsed = 0;
  
  for (let i = 0; i < lines.length; i++) {
    const origLine = lines[i];
    const line = origLine.trim();
    if (!line) continue;

    // 1. Detect Company Headings
    const compMatch = detectCompanyFromHeader(origLine);
    if (compMatch) {
      currentCompanyId = compMatch;
      currentCategory = "Domain Specific"; // Reset category for new company section
      if (!companyQuestionsMap[currentCompanyId]) {
        companyQuestionsMap[currentCompanyId] = [];
      }
      console.log(`[PARSER] Line ${i + 1}: Matched company ID: "${currentCompanyId}"`);
      continue;
    }

    if (!currentCompanyId) {
      continue; // Skip lines before any company heading matches
    }

    // 2. Detect Category Headings under current company
    const catMatch = detectCategoryFromHeading(origLine);
    if (catMatch) {
      currentCategory = catMatch;
      continue;
    }

    // Filter out metadata or divider or info lines
    if (
      line.startsWith("==") ||
      line.startsWith("--") ||
      line.startsWith("Completing") ||
      line.toLowerCase().includes("questions typically progress") ||
      line.toLowerCase().includes("most important topics") ||
      line.toLowerCase().includes("highest priority") ||
      line.toLowerCase().includes("must focus") ||
      line.toLowerCase().includes("frequently asked") ||
      line.toLowerCase().includes("prepare roadmap") ||
      line.toLowerCase().includes("usually focused") ||
      line.toLowerCase().includes("pro tip for") ||
      line.startsWith("Perfect for:") ||
      line.startsWith("Priority order:") ||
      line.includes("interview questions from basic to advanced") ||
      line.toLowerCase().includes("most important topics") ||
      line.toLowerCase().includes("these appear repeatedly") ||
      line.toLowerCase().includes("usually focused by") ||
      line.toLowerCase().includes("practice dsa daily") ||
      line.toLowerCase().includes("topics usually focused")
    ) {
      continue;
    }

    // Extract actual parsed clean question
    let questionText = line;
    // Strip bullet markers, prefixes, indices (e.g., "1. Reverse string", "- Two sum", "5) Explain...")
    questionText = questionText.replace(/^(\d+[\.\)\-\s]+|[\-\*\u2022]\s*)/, "").trim();
    if (questionText.length < 5) {
      continue;
    }

    if (questionText.toLowerCase().includes("interview questions") || questionText.toLowerCase() === "must focus") {
      continue;
    }

    // Generate unique ID in the format: {companySlug}-{category}-{sequenceNumber}
    const safeCat = currentCategory.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const sequenceNumber = String(companyQuestionsMap[currentCompanyId].length + 1).padStart(3, '0');
    const uniqueId = `${currentCompanyId}-${safeCat}-${sequenceNumber}`;
    const diff = inferDifficulty(questionText);
    const tags = inferTags(questionText, currentCategory);

    const qObj: ParsedQuestion = {
      id: uniqueId,
      question: questionText,
      category: currentCategory,
      difficulty: diff,
      tags: tags
    };

    companyQuestionsMap[currentCompanyId].push(qObj);
    totalParsed++;
  }

  console.log(`[IMPORT] Parsing Completed! Identified ${Object.keys(companyQuestionsMap).length} companies with a total of ${totalParsed} questions.`);
  console.log("[IMPORT] Connecting to live Firestore database...");

  // Initialize client Firebase App exactly as src/lib/firebase.ts does!
  const clientApp = getClientApps().length === 0 ? initClientApp(firebaseConfig) : getClientApps()[0];
  const clientDb = initializeFirestore(clientApp, { experimentalForceLongPolling: true }, firebaseConfig.firestoreDatabaseId);

  // 2. Iterate each mapped company and merge/append/update
  for (const [companyId, parsedQList] of Object.entries(companyQuestionsMap)) {
    const compMeta = COMPANY_MAP[companyId];
    const compName = compMeta ? compMeta.name : companyId.charAt(0).toUpperCase() + companyId.slice(1);

    console.log(`[IMPORT] Processing database for "${compName}" (${companyId}) with ${parsedQList.length} parsed source questions...`);

    let existingQuestions: any[] = [];

    try {
      const docRef = clientDoc(clientDb, "interview_questions", companyId);
      const docSnap = await clientGetDoc(docRef);
      if (docSnap.exists()) {
        existingQuestions = docSnap.data().questions || [];
      }
    } catch (e: any) {
      console.warn(`[IMPORT-CLIENT-FETCH] Fetching existing questions failed for ${companyId}:`, e.message || e);
    }

    // Merge duplicate checker
    const duplicateNormalSet = new Set<string>();
    existingQuestions.forEach(q => {
      duplicateNormalSet.add(normalizeCompare(q.question));
    });

    const newQuestionsToAddToMerge: any[] = [];
    parsedQList.forEach(pq => {
      const normText = normalizeCompare(pq.question);
      if (!duplicateNormalSet.has(normText)) {
        duplicateNormalSet.add(normText);
        // Let's make sure the ID matches standard structure and uses sequence number
        const safeCat = pq.category.toLowerCase().replace(/[^a-z0-9]/g, '-');
        const nextIdx = existingQuestions.length + newQuestionsToAddToMerge.length + 1;
        const sequenceNumber = String(nextIdx).padStart(3, '0');
        pq.id = `${companyId}-${safeCat}-${sequenceNumber}`; // format nicely
        newQuestionsToAddToMerge.push(pq);
      }
    });

    const finalMergedQuestions = [...existingQuestions, ...newQuestionsToAddToMerge];

    if (newQuestionsToAddToMerge.length === 0) {
      console.log(`[IMPORT] No new questions to append for "${compName}". All ${parsedQList.length} questions are duplicates.`);
      continue;
    }

    console.log(`[IMPORT] Appending ${newQuestionsToAddToMerge.length} new records. Total merged questions list size: ${finalMergedQuestions.length}.`);

    const payload = {
      companyId: companyId,
      companyName: compName,
      updatedAt: new Date().toISOString(),
      questions: finalMergedQuestions
    };

    try {
      const docRef = clientDoc(clientDb, "interview_questions", companyId);
      await clientSetDoc(docRef, payload);
      console.log(`[IMPORT] Firestore document "interview_questions/${companyId}" written successfully via client SDK!`);
    } catch (err: any) {
      console.error(`[IMPORT] Failed to write "interview_questions/${companyId}" to Firestore:`, err.message || err);
    }
  }

  console.log("[IMPORT] All done! The standard interview questions directory import pipeline is complete!");
  process.exit(0);
}

startImport();

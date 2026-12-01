import { initializeApp as initAdminApp } from 'firebase-admin/app';
import { getFirestore as getAdminFirestore, FieldValue as AdminFieldValue } from 'firebase-admin/firestore';
import { initializeApp as initClientApp } from 'firebase/app';
import { getFirestore as getClientFirestore, doc as clientDoc, setDoc as clientSetDoc } from 'firebase/firestore';
import fs from "fs";
import { getFullyFormedSeedInterviewQuestions } from "./src/data/seedInterviewQuestions.js";

// Load configuration
const configPath = "./firebase-applet-config.json";
if (!fs.existsSync(configPath)) {
  console.error("Error: firebase-applet-config.json not found!");
  process.exit(1);
}

const firebaseConfig = JSON.parse(fs.readFileSync(configPath, "utf-8"));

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

async function seed() {
  console.log(`[SEED-QUESTIONS] Initializing database seeding for ${SEED_COMPANIES.length} companies...`);
  
  // Get all questions
  const generatedQuestions = getFullyFormedSeedInterviewQuestions(SEED_COMPANIES);
  console.log(`[SEED-QUESTIONS] Generated ${generatedQuestions.length} questions to seed.`);

  // 1. Try seeding with the required Admin SDK
  try {
    console.log("[SEED-QUESTIONS] Attempting to seed via Firebase Admin SDK...");
    initAdminApp({
      projectId: firebaseConfig.projectId,
    });
    const adminDb = getAdminFirestore(firebaseConfig.firestoreDatabaseId);

    let adminSuccessCount = 0;
    for (const q of generatedQuestions) {
      const docRef = adminDb.collection("interview_questions").doc(q.id);
      await docRef.set({
        ...q,
        updatedAt: AdminFieldValue.serverTimestamp()
      });
      adminSuccessCount++;
    }

    console.log(`[SEED-QUESTIONS] Admin SDK Seeding SUCCESSFUL! Seeded ${adminSuccessCount}/${generatedQuestions.length} questions.`);
    process.exit(0);

  } catch (adminError: any) {
    console.warn(`[SEED-QUESTIONS] Admin SDK mode skipped (missing system IAM permissions):`, adminError.message || adminError);
    
    // 2. Rollback/Fallback to Client SDK with client keys
    try {
      console.log("[SEED-QUESTIONS] Falling back to Client SDK mode...");
      const clientApp = initClientApp(firebaseConfig);
      const clientDb = getClientFirestore(clientApp, firebaseConfig.firestoreDatabaseId);

      let clientSuccessCount = 0;
      for (const q of generatedQuestions) {
        const docRef = clientDoc(clientDb, "interview_questions", q.id);
        await clientSetDoc(docRef, {
          ...q,
          updatedAt: new Date().toISOString()
        });
        clientSuccessCount++;
      }

      console.log(`[SEED-QUESTIONS] Client SDK Fallback Seeding SUCCESSFUL! Seeded ${clientSuccessCount}/${generatedQuestions.length} questions.`);
      process.exit(0);

    } catch (clientError: any) {
      console.error("[SEED-QUESTIONS] CRITICAL: Both Admin SDK and client fallback seeding modes failed:", clientError.message || clientError);
      process.exit(1);
    }
  }
}

seed();

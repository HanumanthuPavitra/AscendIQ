import { initializeApp as initAdminApp } from 'firebase-admin/app';
import { getFirestore as getAdminFirestore, FieldValue as AdminFieldValue } from 'firebase-admin/firestore';
import { initializeApp as initClientApp } from 'firebase/app';
import { getFirestore as getClientFirestore, doc as clientDoc, setDoc as clientSetDoc } from 'firebase/firestore';
import fs from "fs";
import { getFullyFormedSeedCompanySkills } from "./src/data/seedCompanySkills.js";

// Load configuration
const configPath = "./firebase-applet-config.json";
if (!fs.existsSync(configPath)) {
  console.error("Error: firebase-applet-config.json not found!");
  process.exit(1);
}

const firebaseConfig = JSON.parse(fs.readFileSync(configPath, "utf-8"));

interface CompanySkillDoc {
  companyId: string;
  companyName: string;
  category: "Product-Based" | "Service-Based" | "Startup";
  skills: {
    name: string;
    category: string;
    description: string;
    importance: "High" | "Medium" | "Low";
    learningResources: { title: string; url: string }[];
    practiceResources: { title: string; url: string }[];
  }[];
  updatedAt: any;
}

const SEED_COMPANIES: { id: string; name: string; category: "Product-Based" | "Service-Based" | "Startup" }[] = [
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
  console.log(`[SEED] Initializing database seeding for ${SEED_COMPANIES.length} companies...`);
  
  // Call the system generator to get fully hydrated skills for the mapping
  const generatedSkillsList = getFullyFormedSeedCompanySkills(SEED_COMPANIES);

  // 1. Try seeding with the required Admin SDK
  try {
    console.log("[SEED] Attempting to seed via Firebase Admin SDK...");
    initAdminApp({
      projectId: firebaseConfig.projectId,
    });
    const adminDb = getAdminFirestore(firebaseConfig.firestoreDatabaseId);

    let adminSuccessCount = 0;
    for (const company of SEED_COMPANIES) {
      const docRef = adminDb.collection("company_skills").doc(company.id);
      const companySkillsBlueprints = generatedSkillsList.filter(s => s.companyId === company.id);

      const targetSkills = companySkillsBlueprints.map(s => ({
        name: s.skillName,
        category: s.category || "Domain Specific",
        description: s.description || "",
        importance: s.importanceLevel || "Medium",
        learningResources: (s.learningResources || []).map(r => ({ title: r.title, url: r.url })),
        practiceResources: (s.practiceResources || []).map(r => ({ title: r.title, url: r.url }))
      }));

      const payload: CompanySkillDoc = {
        companyId: company.id,
        companyName: company.name,
        category: company.category,
        skills: targetSkills,
        updatedAt: AdminFieldValue.serverTimestamp()
      };

      await docRef.set(payload);
      adminSuccessCount++;
    }

    console.log(`[SEED] Admin SDK Seeding SUCCESSFUL! Seeded ${adminSuccessCount}/${SEED_COMPANIES.length} documents.`);
    process.exit(0);

  } catch (adminError: any) {
    console.warn(`[SEED] Admin SDK mode skipped (missing system IAM permissions):`, adminError.message || adminError);
    
    // 2. Rollback/Fallback to Client SDK with client keys
    try {
      console.log("[SEED] Falling back to Client SDK mode...");
      const clientApp = initClientApp(firebaseConfig);
      const clientDb = getClientFirestore(clientApp, firebaseConfig.firestoreDatabaseId);

      let clientSuccessCount = 0;
      for (const company of SEED_COMPANIES) {
        const docRef = clientDoc(clientDb, "company_skills", company.id);
        const companySkillsBlueprints = generatedSkillsList.filter(s => s.companyId === company.id);

        const targetSkills = companySkillsBlueprints.map(s => ({
          name: s.skillName,
          category: s.category || "Domain Specific",
          description: s.description || "",
          importance: s.importanceLevel || "Medium",
          learningResources: (s.learningResources || []).map(r => ({ title: r.title, url: r.url })),
          practiceResources: (s.practiceResources || []).map(r => ({ title: r.title, url: r.url }))
        }));

        const payload: CompanySkillDoc = {
          companyId: company.id,
          companyName: company.name,
          category: company.category,
          skills: targetSkills,
          updatedAt: new Date().toISOString()
        };

        await clientSetDoc(docRef, payload);
        clientSuccessCount++;
      }

      console.log(`[SEED] Client SDK Fallback Seeding SUCCESSFUL! Seeded ${clientSuccessCount}/${SEED_COMPANIES.length} documents.`);
      process.exit(0);

    } catch (clientError: any) {
      console.error("[SEED] CRITICAL: Both Admin SDK and client fallback seeding modes failed:", clientError.message || clientError);
      process.exit(1);
    }
  }
}

seed();

export const SEED_COMPANIES_RAW = [
  // Product-Based (20)
  { 
    name: "Google", 
    category: "Product-Based" as const, 
    desc: "Global technology leader specializing in search engines, cloud computing, dynamic systems, and machine learning.",
    logoUrl: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=150&auto=format&fit=crop&q=60",
    hiring: "1. Automated Resume Fit Matrix\n2. Technical Screening (2 Coding Rounds)\n3. Onsite Core Loop (3 Coding + 1 System Design)\n4. Googleness Leadership Evaluation Fit Matrix",
    eligibility: "B.Tech/M.Tech/MCA/MS. Clear history of no academic backlogs. Solid understanding of algorithms, data structures, and distributed systems."
  },
  { 
    name: "Microsoft", 
    category: "Product-Based" as const, 
    desc: "A pioneer in software architectures, enterprise operating systems, productivity clouds, and web platforms.",
    logoUrl: "https://images.unsplash.com/photo-1625014618427-fbc980b974f5?w=150&auto=format&fit=crop&q=60"
  },
  { 
    name: "Amazon", 
    category: "Product-Based" as const, 
    desc: "E-commerce and absolute cloud computing leader optimized for highly distributed web services (AWS).",
    logoUrl: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=150&auto=format&fit=crop&q=60"
  },
  { 
    name: "Meta", 
    category: "Product-Based" as const, 
    desc: "Social system incubator building companion spaces like Facebook, Instagram, and virtual architectures.",
    logoUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=150&auto=format&fit=crop&q=60"
  },
  { 
    name: "Apple", 
    category: "Product-Based" as const, 
    desc: "Consumer electronics marvel focusing on hardware precision, iOS, custom chip designs, and luxury design.",
    logoUrl: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=150&auto=format&fit=crop&q=60"
  },
  { 
    name: "Netflix", 
    category: "Product-Based" as const, 
    desc: "Entertainment streaming juggernaut relying on chaos engineering, microservices, and geo-CDNs.",
    logoUrl: "https://images.unsplash.com/photo-1574375927938-d5a98e8edd86?w=150&auto=format&fit=crop&q=60"
  },
  { 
    name: "Oracle", 
    category: "Product-Based" as const, 
    desc: "Relational database giant offering enterprise systems, Java runtime platforms, and secure clouds." 
  },
  { 
    name: "Adobe", 
    category: "Product-Based" as const, 
    desc: "Creative industry software leader providing PDF processors, Photoshop suites, and digital experiences." 
  },
  { 
    name: "Cisco", 
    category: "Product-Based" as const, 
    desc: "Absolute computing network systems provider optimized for routers, switch architectures, and security." 
  },
  { 
    name: "NVIDIA", 
    category: "Product-Based" as const, 
    desc: "Graphics processing unit (GPU) innovator fueling modern machine learning, gaming systems, and AI." 
  },
  { 
    name: "Intel", 
    category: "Product-Based" as const, 
    desc: "Consumer chip systems manufacturer and semiconductor pioneer directing physical CPU layouts." 
  },
  { 
    name: "Qualcomm", 
    category: "Product-Based" as const, 
    desc: "Wireless tech hardware platform creating high-performance cellular microchips and 5G models." 
  },
  { 
    name: "PayPal", 
    category: "Product-Based" as const, 
    desc: "Digital wallet network routing transactional commerce across world payment networks securely." 
  },
  { 
    name: "Salesforce", 
    category: "Product-Based" as const, 
    desc: "Cloud CRM workflow pioneer enabling enterprise automation, client indexes, and custom layouts." 
  },
  { 
    name: "Uber", 
    category: "Product-Based" as const, 
    desc: "Global mobility service coordinating transit systems, dynamic pricing, and delivery networks in real-time." 
  },
  { 
    name: "Atlassian", 
    category: "Product-Based" as const, 
    desc: "Developer collaboration suite providing Jira trackers, Confluence boards, and code platforms." 
  },
  { 
    name: "SAP", 
    category: "Product-Based" as const, 
    desc: "Enterprise resource planning (ERP) system master enabling systematic global logistics tracking." 
  },
  { 
    name: "VMware", 
    category: "Product-Based" as const, 
    desc: "Virtualization hypervisor architect laying baseline server architectures for cloud setups." 
  },
  { 
    name: "ServiceNow", 
    category: "Product-Based" as const, 
    desc: "Cloud automated workflows coordinator providing ticketing, task routing, and corporate support." 
  },
  { 
    name: "Zoho", 
    category: "Product-Based" as const, 
    desc: "A private suite of SaaS utilities supporting sales, invoice registers, and client records." 
  },

  // Service-Based (19)
  { 
    name: "TCS", 
    category: "Service-Based" as const, 
    desc: "Global IT service provider delivering system architecture calibration, tech support, and cloud migrations.",
    logoUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=60"
  },
  { 
    name: "Infosys", 
    category: "Service-Based" as const, 
    desc: "Digital services major assisting clients with enterprise consulting, business analytics, and integrations.",
    logoUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=150&auto=format&fit=crop&q=60"
  },
  { 
    name: "Wipro", 
    category: "Service-Based" as const, 
    desc: "IT services titan directing infrastructure administration, custom web development, and secure consulting." 
  },
  { 
    name: "HCLTech", 
    category: "Service-Based" as const, 
    desc: "Engineering services coordinator deploying software engineering squads to modernize global operations." 
  },
  { 
    name: "Tech Mahindra", 
    category: "Service-Based" as const, 
    desc: "Network systems support specialist delivering telecommunication consulting and digital logistics." 
  },
  { 
    name: "Accenture", 
    category: "Service-Based" as const, 
    desc: "High-level strategy and technology consulting powerhouse managing complex global transformation plays." 
  },
  { 
    name: "Cognizant", 
    category: "Service-Based" as const, 
    desc: "IT operations manager assisting clients with database modernization, CRM tools, and platform support." 
  },
  { 
    name: "Capgemini", 
    category: "Service-Based" as const, 
    desc: "European tech consulting conglomerate specializing in agile transformations, custom clouds, and analytics." 
  },
  { 
    name: "IBM", 
    category: "Service-Based" as const, 
    desc: "Strategic technology builder offering cloud consulting, mainframe systems, and enterprise storage arrays." 
  },
  { 
    name: "Deloitte", 
    category: "Service-Based" as const, 
    desc: "Advisory leader delivering elite risk auditing, cloud migration blueprints, and tech consulting services." 
  },
  { 
    name: "PwC", 
    category: "Service-Based" as const, 
    desc: "Professional services auditor providing technology risk assessments, software validation, and strategies." 
  },
  { 
    name: "EY", 
    category: "Service-Based" as const, 
    desc: "Executive business audit agency providing strategy solutions, digital risk profiling, and system plans." 
  },
  { 
    name: "KPMG", 
    category: "Service-Based" as const, 
    desc: "Global professional services advisor auditing corporate structures and digital operation pipelines." 
  },
  { 
    name: "DXC Technology", 
    category: "Service-Based" as const, 
    desc: "Infrastructure services operator driving legacy system migrations and cloud virtualization tracks." 
  },
  { 
    name: "LTIMindtree", 
    category: "Service-Based" as const, 
    desc: "Mid-tier tech services specialist focused on app development, microservices, and analytics." 
  },
  { 
    name: "Mphasis", 
    category: "Service-Based" as const, 
    desc: "Financial technology systems builder supplying web applications and system upgrades." 
  },
  { 
    name: "Hexaware", 
    category: "Service-Based" as const, 
    desc: "Automation and testing specialist helping clients strip away manual steps with RPA processes." 
  },
  { 
    name: "Persistent Systems", 
    category: "Service-Based" as const, 
    desc: "Software product design outsourcing center specializing in secure APIs and web apps." 
  },
  { 
    name: "Virtusa", 
    category: "Service-Based" as const, 
    desc: "Digital engineering company delivering optimized modern interfaces and backend systems." 
  },

  // Startups (10)
  { 
    name: "Flipkart", 
    category: "Startup" as const, 
    desc: "E-commerce platform matching buyers with merchandise, supply logistics, and payments.",
    logoUrl: "https://images.unsplash.com/photo-1472851294608-062f824d296e?w=150&auto=format&fit=crop&q=60"
  },
  { 
    name: "Swiggy", 
    category: "Startup" as const, 
    desc: "Hyperlocal delivery network managing instant food deliveries, groceries, and bike couriers.",
    logoUrl: "https://images.unsplash.com/photo-1526367790999-0150786486a9?w=150&auto=format&fit=crop&q=60"
  },
  { 
    name: "Zomato", 
    category: "Startup" as const, 
    desc: "Restaurant finder and delivery facilitator coordinating millions of dining events daily.",
    logoUrl: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=150&auto=format&fit=crop&q=60"
  },
  { 
    name: "Razorpay", 
    category: "Startup" as const, 
    desc: "Developer-focused payment gateway integrating checkouts, card routing, and subscription engines." 
  },
  { 
    name: "PhonePe", 
    category: "Startup" as const, 
    desc: "Massive UPI payment app enabling direct cardless peer money routing across bank accounts natively." 
  },
  { 
    name: "Freshworks", 
    category: "Startup" as const, 
    desc: "Customer desk and CRM SaaS suite emphasizing lightweight, friendly product interfaces." 
  },
  { 
    name: "Meesho", 
    category: "Startup" as const, 
    desc: "Social commerce platform matching independent resellers with bulk merchandise manufacturers." 
  },
  { 
    name: "CRED", 
    category: "Startup" as const, 
    desc: "Premium member club rewarding punctual credit card bill settlements with high-end brand offers." 
  },
  { 
    name: "Groww", 
    category: "Startup" as const, 
    desc: "Lightweight self-directed investing platform for stocks, mutual funds, and wealth creation." 
  },
  { 
    name: "Myntra", 
    category: "Startup" as const, 
    desc: "Fashion and lifestyle online marketplace featuring dynamic recommendations and lookbooks." 
  }
];

const categoryParameters = {
  "Product-Based": {
    hiring: "1. Advanced Resume & Target Filter Screening\n2. Technical Screening (2 Coding Rounds)\n3. Onsite Core Loop (3 Coding + 1 System Design)\n4. Hiring Committee Evaluation Fit Matrix",
    eligibility: "B.Tech/M.Tech/MCA/MS or equivalent builder experience. CGPA 7.0+ with strong baseline in Algorithms, Data Structures, and Distributed System Design.",
    defaultBg: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=60" // Premium Blue abstract
  },
  "Service-Based": {
    hiring: "1. Aptitude & Logical Reasoning MCQ Screen\n2. Technical Code Assessment (Basic Syntax)\n3. Custom Tech Interview Panel (SQL and programming rules)\n4. Management & HR Screening Clearance",
    eligibility: "B.E./B.Tech/MCA/B.Sc. Clear record representing no active backlogs. Minimum 60% overall aggregate required.",
    defaultBg: "https://images.unsplash.com/photo-1557683316-973673baf926?w=150&auto=format&fit=crop&q=60" // Soft orange/purple gradient
  },
  "Startup": {
    hiring: "1. Machine Coding Integration Test (2 Hours to build working API/App)\n2. Fast Practical Coding Screen\n3. High Scalability Architecture Session\n4. Culture Match & Leadership Sync",
    eligibility: "Strong technical intuition with high autonomy. Active GitHub contributor with a proven record of shipping web products.",
    defaultBg: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=150&auto=format&fit=crop&q=60" // Vibrant gradient abstract
  }
};

export function getFullyFormedSeedCompanies() {
  return SEED_COMPANIES_RAW.map(comp => {
    const params = categoryParameters[comp.category];
    const slug = comp.name.toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/ /g, '-');
      
    return {
      id: slug,
      name: comp.name,
      category: comp.category,
      description: comp.desc,
      logoUrl: comp.logoUrl || params.defaultBg,
      hiringProcess: comp.hiring || params.hiring,
      eligibilityCriteria: comp.eligibility || params.eligibility
    };
  });
}

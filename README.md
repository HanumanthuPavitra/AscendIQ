# AscendIQ - Production Readiness & Deployment Suite

AscendIQ is an AI-powered interview preparation and skill gap detection platform engineered to land candidate offers in top tier tech companies. This directory is curated with high-performance production configuration, robust security headers, custom notification layers, dynamic page-based caching, and responsive error mitigation strategies.

---

## 🚀 Key Features Built for Production

- **Separation of Concerns & Env Validation**: Advanced dual-context environment validation checking security parameters on both client and server launch.
- **Micro-Performance Orchestration**: Route-based code splitting utilizing `React.lazy` and `React.Suspense` with bespoke, content-aware loaders (`DashboardSkeleton`) to maximize performance in high-speed networks.
- **Client Resilience Systems**: Fully offline status indicators and self-dismissing accessible Toast notifications to keep studying seamless during connection dropouts.
- **Secure Cloud Rules**: Rigorous, schema-backed Firestore Security Rules incorporating data validators, type safety constraints, and default-deny firewalls.
- **Edge Security Headers**: Hardened `firebase.json` headers deploying Strict Content Security Policies (CSP), HSTS, `X-Frame-Options` (Clickjacking prevention), and MIME-type sniffing defenses.
- **CI/CD Integration**: Fully functional, caching-enabled GitHub Actions deployments ready for multi-channel staging or direct production delivery on merging events.

---

## 🛠️ CLI Operations & Command Cheat Sheet

### 1. Local Development
```bash
# Install core packages (React + Node + Build Engines)
npm install

# Boot Express + Vite local full-stack server
npm run dev
```

### 2. Automated Validation
```bash
# Lint, static type analysis, and module health checks
npm run lint
```

### 3. Production Bundling
```bash
# Compile static React assets and generate Node Server bundles
npm run build

# Start stand-alone Node production server locally
npm run start
```

### 4. Firebase CLI Integrations
```bash
# Log in to secure Firebase cloud account
npx firebase login

# Deploy Firestore rules & indices only
npx firebase deploy --only firestore

# Compile and deploy cloud functions in `/functions`
npm run --prefix functions build && npx firebase deploy --only functions

# Deploy full application (Hosting + Rules + Functions)
npx firebase deploy
```

---

## 🔑 Environment Variables Specification (`.env`)

Add a `.env` file in the project root based on the provided template:

| Key | Type | Description | Production Baseline |
| :--- | :--- | :--- | :--- |
| `GEMINI_API_KEY` | Secret | Required for live resume scanner. Injected securely in Cloud Run. | Cloud Secret Manager |
| `APP_URL` | String | Hosting target for public clients. | Live Web URL |
| `ADMIN_ACCESS_CODE` | Passcode | String containing passcode to register admin roles. | Custom Secret Hash |
| `VITE_FIREBASE_API_KEY` | Public config | Client API Key for custom Hosting overrides. | Client Console key |
| `VITE_FIREBASE_PROJECT_ID` | Public config | Client Project identifier override. | Project ID |

---

## 🏥 Troubleshooting & Resolution Guide

### 🚨 Invalid API Key / Authentication Errors
- **Root Cause**: Client tries to connect with invalid or mock secrets.
- **Resolution**: Check `/src/firebase-applet-config.json` is correctly synchronized with your active console values, or define `VITE_FIREBASE_API_KEY` directly in your secure environment.

### 🔌 Missing Gemini AI Scanner Results
- **Root Cause**: Invalid `GEMINI_API_KEY` on the Node server or server connection timeouts.
- **Resolution**: Ensure the key exists in your system variables (configured via Settings in AI Studio). The backend logs will show `Environment validation completed with Warnings` if missing on start.

### 🌐 Cross-Origin (CORS) Problems on APIs
- **Root Cause**: Backend API route handles requests from undefined hostnames.
- **Resolution**: In Express configuration, authorize the respective Cloud Run / Firebase Hosting URL inside the API middlewares or use the matched reversed-proxy settings on custom routing blocks.

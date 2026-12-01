/**
 * Environment & Configuration Validator for AscendIQ
 * Prevents common misconfigurations and helps troubleshoot active deployments.
 */

export interface EnvValidationResult {
  valid: boolean;
  warnings: string[];
  errors: string[];
}

export function validateEnvironment(): EnvValidationResult {
  const result: EnvValidationResult = {
    valid: true,
    warnings: [],
    errors: [],
  };

  // Determine environment
  const isServer = typeof window === 'undefined';

  if (isServer) {
    // 1. Server-side validations
    const geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey || geminiKey === 'MY_GEMINI_API_KEY') {
      result.warnings.push('GEMINI_API_KEY is not defined or is using the default placeholder. AI Resume Analysis and Smart Roadmap features will operate in simulation mode.');
    }

    const adminCode = process.env.ADMIN_ACCESS_CODE;
    if (!adminCode || adminCode === 'ASCEND_ADMIN_2026') {
      result.warnings.push('ADMIN_ACCESS_CODE is currently set to the default fallback passcode. Secure production deployments should set a custom passcode.');
    }
  } else {
    // 2. Client-side validations
    const hRef = window.location.hostname;
    const isLocal = hRef === 'localhost' || hRef === '127.0.0.1';

    // Check custom VITE variables vs applet config
    const hasCustomApiKey = !!(import.meta as any).env?.VITE_FIREBASE_API_KEY;
    
    if (!hasCustomApiKey) {
      result.warnings.push('Using default Applet Firestore credentials. For isolated client deployment, define VITE_FIREBASE_API_KEY.');
    }

    // Capture offline status on start
    if (!navigator.onLine) {
      result.warnings.push('You are currently running the workspace in OFFLINE mode. Some cloud requests might fail.');
    }
  }

  if (result.errors.length > 0) {
    result.valid = false;
  }

  return result;
}

export function logEnvValidation(): void {
  const check = validateEnvironment();
  const context = typeof window === 'undefined' ? '[Server envValidation]' : '[Browser envValidation]';

  if (!check.valid) {
    console.error(`${context} Environment has critical configuration ERRORS:`);
    check.errors.forEach(err => console.error(` - Error: ${err}`));
  } else if (check.warnings.length > 0) {
    console.warn(`${context} Environment validation completed with Warnings:`);
    check.warnings.forEach(warn => console.warn(` - Warning: ${warn}`));
  } else {
    console.log(`${context} Environment parameters validated successfully.`);
  }
}

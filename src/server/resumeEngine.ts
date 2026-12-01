import { GoogleGenAI, Type } from '@google/genai';
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import mammoth from 'mammoth';
import { RAW_COMPANY_SKILLS_MAP } from '../data/seedCompanySkills';

// Dual ESM/CJS-safe require for pdf-parse v2
const getRequire = () => {
  if (typeof require !== 'undefined') return require;
  let fallbackUrl: string;
  try {
    // @ts-ignore
    if (typeof import.meta !== 'undefined' && import.meta.url) {
      // @ts-ignore
      fallbackUrl = import.meta.url;
    } else {
      fallbackUrl = pathToFileURL(__filename).href;
    }
  } catch {
    fallbackUrl = pathToFileURL(path.join(process.cwd(), 'server.js')).href;
  }
  return createRequire(fallbackUrl);
};

const requireFn = getRequire();
const pdfParseModule = requireFn('pdf-parse');
const PDFParseClass = pdfParseModule.PDFParse;

export const MAX_RESUME_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export type DocumentClassification =
  | 'Valid Resume'
  | 'Academic Certificate'
  | 'Professional Certificate'
  | 'Project Report'
  | 'General Document'
  | 'Unreadable or Corrupted Document'
  | 'Insufficient Resume Information';

export interface FileValidationResult {
  ok: boolean;
  fileType?: 'pdf' | 'docx';
  classification?: DocumentClassification;
  userMessage?: string;
  code?: string;
}

export interface TextExtractionResult {
  ok: boolean;
  text: string;
  ocrUsed: boolean;
  pageCount?: number;
  classification?: DocumentClassification;
  userMessage?: string;
  code?: string;
}

export interface DocumentClassificationResult {
  valid: boolean;
  classification: DocumentClassification;
  confidence: number;
  detectedSections: string[];
  reasoning: string;
  userMessage: string;
}

export interface SkillEvidenceItem {
  skill: string;
  category: string;
  evidenceLevel: 'Demonstrated in Work/Internship' | 'Demonstrated in Project' | 'Mentioned Only';
  evidenceSource: string;
}

export interface ProjectEvaluationItem {
  projectName: string;
  technologiesUsed: string[];
  problemSolved: string;
  technicalRelevance: 'High' | 'Medium' | 'Low';
  implementationComplexity: 'High' | 'Medium' | 'Low';
  practicalApplication: string;
  roleRelevance: string;
  individualContribution: string;
  improvementSuggestion: string;
}

export interface CategorizedMissingSkill {
  skillName: string;
  whyItMatters: string;
  resumeStatus: 'Demonstrated' | 'Partially Demonstrated' | 'Mentioned Only' | 'Not Found in Resume';
  practicalStep: string;
}

export interface IntelligentResumeAnalysis {
  companyId: string;
  companyName: string;
  targetRole: string;
  requirementSource: 'company_database' | 'general_role_expectations';
  requirementSourceNote: string;
  candidateProfile: {
    candidateName: string;
    candidateType: 'Fresher / Student' | 'Experienced Candidate';
    experienceLevel: string;
    education: string[];
    skillsWithEvidence: SkillEvidenceItem[];
    projects: string[];
    internshipsOrWork: string[];
    certifications: string[];
    achievements: string[];
    contactInfoDetected: boolean;
  };
  atsCompatibility: {
    estimatedScore: number;
    isEstimate: true;
    disclaimer: string;
    positiveContributors: string[];
    satisfiedRequirements: string[];
    partiallySatisfiedRequirements: string[];
    missingRequirements: string[];
    improvementActions: string[];
  };
  jobReadiness: {
    score: number;
    methodology: string;
    nonGuaranteeNotice: string;
    suitabilityTier: string;
    fresherFairnessApplied: boolean;
  };
  strengths: Array<{
    point: string;
    evidence: string;
  }>;
  weaknessesAndGaps: Array<{
    gap: string;
    reason: string;
  }>;
  categorizedMissingSkills: {
    essentialSkills: CategorizedMissingSkill[];
    importantSupportingSkills: CategorizedMissingSkill[];
    additionalAdvantageSkills: CategorizedMissingSkill[];
  };
  projectEvaluations: ProjectEvaluationItem[];
  personalizedRoadmap: {
    immediateImprovements: string[];
    technicalImprovements: string[];
    interviewPreparation: string[];
  };
  // Backward compatibility fields for existing UI & Firestore rules
  extractedSkills: {
    technicalSkills: string[];
    programmingLanguages: string[];
    frameworks: string[];
    databases: string[];
    tools: string[];
    certifications: string[];
    projects: string[];
    education: string[];
    experience: string[];
  };
  matchedSkills: string[];
  missingSkills: string[];
  readinessScore: number;
  atsScore: number;
  skills_match_score: number;
  project_relevance_score: number;
  experience_score: number;
  ats_score: number;
  overall_score: number;
  strengthsText: string[];
  improvements: string[];
  interview_topics: string[];
  analyzedAt: string;
  ocrUsed?: boolean;
}

const REJECTION_MESSAGES: Record<Exclude<DocumentClassification, 'Valid Resume'>, string> = {
  'Academic Certificate':
    'This document appears to be an academic certificate or transcript rather than a resume. Please upload your latest resume containing your skills, education, and projects or experience.',
  'Professional Certificate':
    'This document appears to be a course or professional certificate rather than a resume. Please upload your latest resume.',
  'Project Report':
    'This file appears to be an academic or technical project report rather than a resume. Please upload a concise resume containing your educational qualifications, skills, projects, and professional details.',
  'General Document':
    'This file appears to be a general document rather than a candidate resume. Please upload an actual resume (PDF or DOCX) containing your qualifications, skills, and experience or projects.',
  'Unreadable or Corrupted Document':
    "We couldn't extract readable information from this file. Please upload a clear, text-readable, unencrypted PDF or DOCX resume.",
  'Insufficient Resume Information':
    'This document does not contain enough resume-related information (such as education, skills, projects, or experience) for a reliable analysis. Please upload a complete resume.',
};

// =========================================================================
// STAGE 1: STRICT FILE-LEVEL VALIDATION (MIME + MAGIC BYTES + SIZE + CORRUPTION)
// =========================================================================
export function validateResumeFileSignature(
  buffer: Buffer,
  originalName: string,
  mimeType?: string
): FileValidationResult {
  if (!buffer || buffer.length === 0) {
    return {
      ok: false,
      classification: 'Unreadable or Corrupted Document',
      code: 'EMPTY_FILE',
      userMessage: 'This file is empty (0 bytes) and cannot be analyzed. Please upload a valid PDF or DOCX resume.',
    };
  }

  if (buffer.length > MAX_RESUME_FILE_SIZE_BYTES) {
    return {
      ok: false,
      classification: 'Unreadable or Corrupted Document',
      code: 'FILE_TOO_LARGE',
      userMessage: 'File size exceeds the 10 MB limit. Please upload a smaller PDF or DOCX resume.',
    };
  }

  const ext = (originalName || '').split('.').pop()?.toLowerCase() || '';
  if (ext !== 'pdf' && ext !== 'docx') {
    return {
      ok: false,
      classification: 'General Document',
      code: 'UNSUPPORTED_EXTENSION',
      userMessage: `Unsupported file format (.${ext || 'unknown'}). Only PDF and DOCX resume files are accepted.`,
    };
  }

  const mimeLower = (mimeType || '').toLowerCase();
  if (ext === 'pdf') {
    if (
      mimeLower &&
      mimeLower !== 'application/pdf' &&
      mimeLower !== 'application/x-pdf' &&
      mimeLower !== 'application/octet-stream' &&
      mimeLower !== 'binary/octet-stream'
    ) {
      return {
        ok: false,
        classification: 'General Document',
        code: 'MIME_MISMATCH_PDF',
        userMessage: `Invalid file type (${mimeLower}). Please upload a genuine PDF resume, not a renamed ${mimeLower} file.`,
      };
    }

    // Check PDF magic bytes (%PDF-) within the first 1024 bytes
    const headerSlice = buffer.subarray(0, Math.min(buffer.length, 1024)).toString('latin1');
    if (!headerSlice.includes('%PDF-')) {
      // Check if it is an image / plain text / HTML renamed as .pdf
      return {
        ok: false,
        classification: 'Unreadable or Corrupted Document',
        code: 'INVALID_PDF_SIGNATURE',
        userMessage: 'This file does not have a valid PDF signature (%PDF-) and appears corrupted or misnamed. Please upload a genuine PDF or DOCX resume.',
      };
    }

    if (buffer.length < 100) {
      return {
        ok: false,
        classification: 'Unreadable or Corrupted Document',
        code: 'TRUNCATED_PDF',
        userMessage: 'This PDF file is truncated or corrupted and contains no readable pages. Please upload a complete PDF resume.',
      };
    }

    return { ok: true, fileType: 'pdf' };
  }

  // DOCX checks
  if (
    mimeLower &&
    mimeLower !== 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' &&
    mimeLower !== 'application/zip' &&
    mimeLower !== 'application/octet-stream' &&
    mimeLower !== 'binary/octet-stream'
  ) {
    return {
      ok: false,
      classification: 'General Document',
      code: 'MIME_MISMATCH_DOCX',
      userMessage: `Invalid file type (${mimeLower}). Please upload a genuine DOCX resume.`,
    };
  }

  // Legacy binary .doc (OLE2 Compound File) check
  if (
    buffer.length >= 4 &&
    buffer[0] === 0xd0 &&
    buffer[1] === 0xcf &&
    buffer[2] === 0x11 &&
    buffer[3] === 0xe0
  ) {
    return {
      ok: false,
      classification: 'General Document',
      code: 'LEGACY_DOC_FORMAT',
      userMessage: 'Legacy .doc format detected. Please convert or save your resume as a modern .docx or .pdf file.',
    };
  }

  // Must start with ZIP local file header PK\x03\x04
  if (
    buffer.length < 30 ||
    buffer[0] !== 0x50 ||
    buffer[1] !== 0x4b ||
    buffer[2] !== 0x03 ||
    buffer[3] !== 0x04
  ) {
    return {
      ok: false,
      classification: 'Unreadable or Corrupted Document',
      code: 'INVALID_DOCX_SIGNATURE',
      userMessage: 'This file does not have a valid DOCX archive signature and appears corrupted or misnamed. Please upload a genuine DOCX or PDF resume.',
    };
  }

  // Verify ZIP contains DOCX XML markers
  const hasWordXml =
    buffer.includes(Buffer.from('word/document.xml')) ||
    buffer.includes(Buffer.from('[Content_Types].xml'));
  if (!hasWordXml) {
    return {
      ok: false,
      classification: 'Unreadable or Corrupted Document',
      code: 'NOT_A_DOCX_ARCHIVE',
      userMessage: 'This file is a ZIP archive that does not contain valid DOCX document XML content. Please upload a genuine DOCX resume.',
    };
  }

  return { ok: true, fileType: 'docx' };
}

// =========================================================================
// STAGE 2: TEXT EXTRACTION + GEMINI MULTIMODAL OCR FOR SCANNED PDFs
// =========================================================================
function countMeaningfulWords(text: string): number {
  const words = (text || '')
    .replace(/[^a-zA-Z0-9+#.\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && /[a-zA-Z0-9]/.test(w));
  return words.length;
}

function hasHighGibberishRatio(text: string): boolean {
  if (!text || text.length < 20) return false;
  const badChars = (text.match(/\uFFFD/g) || []).length;
  const printableRatio =
    (text.match(/[a-zA-Z0-9\s.,;:'"()\[\]{}\-_/\\@#$%&*+=!?]/g) || []).length / text.length;
  return badChars / text.length > 0.15 || printableRatio < 0.65;
}

export async function extractDocumentText(
  buffer: Buffer,
  fileType: 'pdf' | 'docx',
  ai: GoogleGenAI | null
): Promise<TextExtractionResult> {
  if (fileType === 'docx') {
    try {
      const result = await mammoth.extractRawText({ buffer });
      const text = (result.value || '').trim();
      if (!text || countMeaningfulWords(text) === 0) {
        return {
          ok: false,
          text: '',
          ocrUsed: false,
          classification: 'Unreadable or Corrupted Document',
          code: 'EMPTY_DOCX_TEXT',
          userMessage:
            "We couldn't extract readable text from this DOCX file (it may be blank or contain only embedded images). Please upload a clear, text-readable PDF or DOCX resume.",
        };
      }
      if (hasHighGibberishRatio(text)) {
        return {
          ok: false,
          text: '',
          ocrUsed: false,
          classification: 'Unreadable or Corrupted Document',
          code: 'CORRUPTED_DOCX_ENCODING',
          userMessage: REJECTION_MESSAGES['Unreadable or Corrupted Document'],
        };
      }
      return { ok: true, text, ocrUsed: false };
    } catch (err: any) {
      return {
        ok: false,
        text: '',
        ocrUsed: false,
        classification: 'Unreadable or Corrupted Document',
        code: 'CORRUPTED_DOCX',
        userMessage:
          'This DOCX file appears corrupted and could not be parsed. Please re-export a clean DOCX or PDF copy of your resume.',
      };
    }
  }

  // PDF extraction using pdf-parse v2 PDFParse class
  let extractedText = '';
  let pageCount = 0;
  let parser: any = null;

  const rawLatin = buffer.toString('latin1');
  const hasEncryptMarker = /\/Encrypt\b/.test(rawLatin);

  try {
    parser = new PDFParseClass({ data: new Uint8Array(buffer) });
    const parsed = await parser.getText();
    extractedText = (parsed?.text || '').trim();
    pageCount = typeof parsed?.total === 'number' ? parsed.total : (parsed?.pages?.length || 1);
  } catch (err: any) {
    const errName = err?.name || '';
    const errMsg = (err?.message || '').toLowerCase();
    if (
      errName === 'PasswordException' ||
      errMsg.includes('password') ||
      errMsg.includes('encrypted') ||
      hasEncryptMarker
    ) {
      return {
        ok: false,
        text: '',
        ocrUsed: false,
        classification: 'Unreadable or Corrupted Document',
        code: 'PASSWORD_PROTECTED_PDF',
        userMessage:
          'This PDF is password-protected or encrypted. Please remove the password protection and re-upload an unlocked PDF or DOCX resume.',
      };
    }

    return {
      ok: false,
      text: '',
      ocrUsed: false,
      classification: 'Unreadable or Corrupted Document',
      code: 'CORRUPTED_PDF',
      userMessage:
        'This PDF file appears corrupted or malformed and could not be read. Please re-export a valid PDF or DOCX resume.',
    };
  } finally {
    if (parser && typeof parser.destroy === 'function') {
      try {
        await parser.destroy();
      } catch {
        // ignore cleanup error
      }
    }
  }

  if (hasEncryptMarker && countMeaningfulWords(extractedText) < 10) {
    return {
      ok: false,
      text: '',
      ocrUsed: false,
      classification: 'Unreadable or Corrupted Document',
      code: 'ENCRYPTED_PDF',
      userMessage:
        'This PDF is encrypted or protected. Please export an unencrypted copy and upload again.',
    };
  }

  // Check if readable text was found; if sparse/empty, try Gemini Multimodal OCR for scanned PDFs
  const meaningfulWords = countMeaningfulWords(extractedText);
  if (meaningfulWords >= 18 && !hasHighGibberishRatio(extractedText)) {
    return { ok: true, text: extractedText, ocrUsed: false, pageCount };
  }

  // Attempt OCR with Gemini if available and PDF size <= 8MB
  if (ai && buffer.length <= 8 * 1024 * 1024) {
    try {
      const ocrResp = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: 'application/pdf',
                data: buffer.toString('base64'),
              },
            },
            {
              text: 'Perform strict verbatim OCR transcription on this PDF document. Extract ALL visible text accurately preserving section headers, bullet points, dates, institutions, skills, and project descriptions. Do NOT invent, guess, or add any text that is not visible in the document. If the document is completely blank, corrupted, or illegible, respond ONLY with exact token: [UNREADABLE_PDF]',
            },
          ],
        },
        config: {
          systemInstruction:
            'You are a high-precision OCR document reader. Transcribe only text visibly present in the PDF. Never fabricate sample resumes.',
        },
      });

      const ocrText = (ocrResp.text || '').trim();
      if (
        ocrText &&
        !ocrText.includes('[UNREADABLE_PDF]') &&
        countMeaningfulWords(ocrText) >= 18 &&
        !hasHighGibberishRatio(ocrText)
      ) {
        return { ok: true, text: ocrText, ocrUsed: true, pageCount };
      }
    } catch (ocrErr: any) {
      console.warn('Gemini OCR fallback failed:', ocrErr?.message || ocrErr);
    }
  }

  if (meaningfulWords >= 3 && !hasHighGibberishRatio(extractedText)) {
    return { ok: true, text: extractedText, ocrUsed: false, pageCount };
  }

  return {
    ok: false,
    text: '',
    ocrUsed: false,
    pageCount,
    classification: 'Unreadable or Corrupted Document',
    code: 'NO_READABLE_TEXT',
    userMessage: REJECTION_MESSAGES['Unreadable or Corrupted Document'],
  };
}

// =========================================================================
// STAGE 3: INTELLIGENT DOCUMENT CLASSIFICATION
// =========================================================================
interface HeuristicSignals {
  wordCount: number;
  detectedSections: string[];
  hasContact: boolean;
  hasEducation: boolean;
  hasSkills: boolean;
  hasProjects: boolean;
  hasExperience: boolean;
  hasCertificationsSection: boolean;
  academicCertHits: number;
  profCertHits: number;
  projectReportHits: number;
  generalDocHits: number;
}

function inspectDocumentSignals(text: string): HeuristicSignals {
  const lower = text.toLowerCase();
  const wordCount = countMeaningfulWords(text);

  const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text);
  const hasPhone = /(?:\+?\d{1,3}[\s-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/.test(text);
  const hasLinks = /(?:linkedin\.com|github\.com|portfolio|leetcode\.com|hackerrank\.com)/i.test(text);
  const hasContact = hasEmail || hasPhone || hasLinks;

  const hasEducation =
    /\b(education|academic background|qualifications?|b\.?\s?tech|b\.?\s?e\.?|b\.?\s?sc|bachelor|master|m\.?\s?tech|m\.?\s?sc|mba|cgpa|gpa|university|institute of technology|diploma)\b/i.test(
      lower
    );

  const hasSkills =
    /\b(technical skills|core competencies|skills|technologies|programming languages|tech stack|tools\s*&\s*frameworks|frameworks\s*&\s*tools)\b/i.test(
      lower
    );

  const hasProjects =
    /\b(projects?|personal projects?|academic projects?|key projects?|capstone project|developed|engineered|implemented|built a)\b/i.test(
      lower
    );

  const hasExperience =
    /\b(experience|work experience|employment|internship|internships?|career history|work history|software engineer|developer intern)\b/i.test(
      lower
    );

  const hasCertificationsSection = /\b(certifications?|licenses?\s*&\s*certifications?|achievements?|honors?|awards?)\b/i.test(
    lower
  );

  const detectedSections: string[] = [];
  if (hasContact) detectedSections.push('Contact Information');
  if (/\b(summary|career objective|objective|professional summary|profile)\b/i.test(lower))
    detectedSections.push('Summary / Objective');
  if (hasEducation) detectedSections.push('Education');
  if (hasSkills) detectedSections.push('Skills');
  if (hasExperience) detectedSections.push('Experience / Internships');
  if (hasProjects) detectedSections.push('Projects');
  if (hasCertificationsSection) detectedSections.push('Certifications / Achievements');

  const academicCertPhrases = [
    'provisional certificate',
    'bonafide certificate',
    'degree certificate',
    'convocation',
    'controller of examinations',
    'statement of marks',
    'grade card',
    'academic transcript',
    'marksheet',
    'registrar',
    'university examination',
    'awarded the degree',
    'passed the examination',
    'certificate of merit',
    'dean of academics',
  ];
  const profCertPhrases = [
    'this is to certify that',
    'hereby certifies that',
    'certificate of completion',
    'certificate of achievement',
    'certificate of participation',
    'proudly presented to',
    'successfully completed the course',
    'has successfully completed',
    'verified certificate',
    'credential id',
    'verify at',
    'authorized instructor',
    'course instructor',
    'coursera',
    'udemy',
    'edx',
    'nptel',
    'issued on',
  ];
  const projectReportPhrases = [
    'table of contents',
    'list of figures',
    'list of tables',
    'submitted in partial fulfillment',
    'partial fulfilment of the requirements',
    'chapter 1',
    'chapter 2',
    'chapter 3',
    'literature survey',
    'literature review',
    'acknowledgement',
    'acknowledgment',
    'existing system',
    'proposed system',
    'conclusion and future scope',
    'bibliography',
    'department of computer science',
    'under the guidance of',
    'project report',
    'mini project report',
    'major project report',
    'dissertation',
    'thesis',
  ];
  const generalDocPhrases = [
    'invoice',
    'total amount due',
    'tax receipt',
    'bill to',
    'assignment question',
    'answer the following',
    'syllabus',
    'course outline',
    'minutes of meeting',
    'dear sir',
    'dear madam',
    'to whom it may concern',
    'lorem ipsum',
  ];

  const countHits = (phrases: string[]) => phrases.filter((p) => lower.includes(p)).length;

  return {
    wordCount,
    detectedSections,
    hasContact,
    hasEducation,
    hasSkills,
    hasProjects,
    hasExperience,
    hasCertificationsSection,
    academicCertHits: countHits(academicCertPhrases),
    profCertHits: countHits(profCertPhrases),
    projectReportHits: countHits(projectReportPhrases),
    generalDocHits: countHits(generalDocPhrases),
  };
}

function deterministicClassifyDocument(text: string, signals: HeuristicSignals): DocumentClassificationResult {
  if (!text || signals.wordCount < 2 || hasHighGibberishRatio(text)) {
    return {
      valid: false,
      classification: 'Unreadable or Corrupted Document',
      confidence: 0.95,
      detectedSections: signals.detectedSections,
      reasoning: 'Very few or no readable words could be extracted from the file.',
      userMessage: REJECTION_MESSAGES['Unreadable or Corrupted Document'],
    };
  }

  if (signals.wordCount < 10) {
    return {
      valid: false,
      classification: 'Insufficient Resume Information',
      confidence: 0.92,
      detectedSections: signals.detectedSections,
      reasoning: `Only ${signals.wordCount} readable words found; insufficient resume information for analysis.`,
      userMessage: REJECTION_MESSAGES['Insufficient Resume Information'],
    };
  }

  const resumePillarCount = [
    signals.hasContact,
    signals.hasEducation,
    signals.hasSkills,
    signals.hasProjects || signals.hasExperience,
  ].filter(Boolean).length;

  // Detect Academic Certificate / Marksheet before resume check if strong signals & low CV structure
  if (
    signals.academicCertHits >= 2 ||
    (signals.academicCertHits >= 1 && !signals.hasSkills && !signals.hasProjects && signals.wordCount < 350)
  ) {
    return {
      valid: false,
      classification: 'Academic Certificate',
      confidence: 0.92,
      detectedSections: signals.detectedSections,
      reasoning: 'Document matches academic certificate/transcript phrasing without full resume sections.',
      userMessage: REJECTION_MESSAGES['Academic Certificate'],
    };
  }

  // Detect Professional Certificate
  if (
    (signals.profCertHits >= 2 && (!signals.hasSkills || !signals.hasEducation || signals.wordCount < 220)) ||
    (signals.profCertHits >= 1 && resumePillarCount <= 1 && signals.wordCount < 180)
  ) {
    return {
      valid: false,
      classification: 'Professional Certificate',
      confidence: 0.92,
      detectedSections: signals.detectedSections,
      reasoning: 'Document matches course completion / professional certification format rather than a CV.',
      userMessage: REJECTION_MESSAGES['Professional Certificate'],
    };
  }

  // Detect Project Report
  if (
    signals.projectReportHits >= 3 ||
    (signals.projectReportHits >= 2 && !signals.hasSkills && !signals.hasContact)
  ) {
    return {
      valid: false,
      classification: 'Project Report',
      confidence: 0.91,
      detectedSections: signals.detectedSections,
      reasoning: 'Document matches multi-chapter project report / dissertation structure.',
      userMessage: REJECTION_MESSAGES['Project Report'],
    };
  }

  // Insufficient Resume Information
  if (signals.wordCount < 30 || resumePillarCount < 2) {
    // Check if it looks like an unrelated general doc
    if (signals.generalDocHits >= 1 || (resumePillarCount === 0 && signals.wordCount >= 40)) {
      return {
        valid: false,
        classification: 'General Document',
        confidence: 0.85,
        detectedSections: signals.detectedSections,
        reasoning: 'Document contains general prose or non-CV content lacking resume indicators.',
        userMessage: REJECTION_MESSAGES['General Document'],
      };
    }

    return {
      valid: false,
      classification: 'Insufficient Resume Information',
      confidence: 0.88,
      detectedSections: signals.detectedSections,
      reasoning: `Only ${signals.wordCount} words and ${resumePillarCount} resume section(s) found; insufficient for reliable evaluation.`,
      userMessage: REJECTION_MESSAGES['Insufficient Resume Information'],
    };
  }

  // Unrelated long document with zero CV structure
  if (signals.generalDocHits >= 2 && !signals.hasSkills && !signals.hasExperience) {
    return {
      valid: false,
      classification: 'General Document',
      confidence: 0.88,
      detectedSections: signals.detectedSections,
      reasoning: 'Document exhibits general document patterns without resume structure.',
      userMessage: REJECTION_MESSAGES['General Document'],
    };
  }

  return {
    valid: true,
    classification: 'Valid Resume',
    confidence: Math.min(0.97, 0.72 + resumePillarCount * 0.06),
    detectedSections: signals.detectedSections,
    reasoning: `Identified genuine candidate resume with sections: ${signals.detectedSections.join(', ')}.`,
    userMessage: 'Valid resume verified.',
  };
}

export async function classifyDocumentContent(
  text: string,
  ai: GoogleGenAI | null
): Promise<DocumentClassificationResult> {
  const signals = inspectDocumentSignals(text);
  const heuristic = deterministicClassifyDocument(text, signals);

  // Hard deterministic stop for very short / unintelligible text
  if (signals.wordCount < 12) {
    return heuristic;
  }

  // Hard deterministic stop for unmistakable certificates / project reports without resume pillars
  if (
    !heuristic.valid &&
    (heuristic.classification === 'Academic Certificate' ||
      heuristic.classification === 'Professional Certificate' ||
      heuristic.classification === 'Project Report') &&
    signals.hasSkills === false &&
    signals.hasExperience === false
  ) {
    return heuristic;
  }

  if (ai) {
    try {
      const truncated = text.slice(0, 12000);
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Classify the following uploaded document strictly into ONE of the 7 allowed categories based ONLY on its actual content:
1. "Valid Resume" — Includes BOTH experienced professionals AND students/freshers (note: a fresher resume may have Education, Skills, Projects, and Certifications with zero work experience; also tolerate unconventional formatting if genuine resume info is present).
2. "Academic Certificate" — University degrees, provisional/bonafide certificates, marksheets, grade transcripts, diplomas.
3. "Professional Certificate" — Course completion certificates (Coursera, Udemy, AWS, NPTEL, workshops, internships certificates).
4. "Project Report" — Academic/technical project reports, theses, assignments with Table of Contents, Chapters, Abstract, Literature Survey, Conclusion.
5. "General Document" — Invoices, receipts, articles, textbooks, question papers, notices, essays, unrelated PDFs.
6. "Unreadable or Corrupted Document" — Garbled text, empty or incoherent artifact strings.
7. "Insufficient Resume Information" — Too sparse or minimal (e.g., just a name and 1 sentence) to analyze reliably as a resume.

DOCUMENT TEXT:
"""
${truncated}
"""

PRE-SCAN SIGNALS: ${JSON.stringify(signals)}`,
        config: {
          systemInstruction:
            'You are a strict document validation gatekeeper for a hiring & career platform. Distinguish genuine resumes (including fresher resumes with no work history) from certificates, project reports, general documents, and insufficient text. Return strict JSON matching the schema.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              classification: {
                type: Type.STRING,
                enum: [
                  'Valid Resume',
                  'Academic Certificate',
                  'Professional Certificate',
                  'Project Report',
                  'General Document',
                  'Unreadable or Corrupted Document',
                  'Insufficient Resume Information',
                ],
              },
              confidence: { type: Type.NUMBER },
              detectedSections: { type: Type.ARRAY, items: { type: Type.STRING } },
              reasoning: { type: Type.STRING },
            },
            required: ['classification', 'confidence', 'detectedSections', 'reasoning'],
          },
        },
      });

      if (response.text) {
        const parsed = JSON.parse(response.text.trim());
        const cls = parsed.classification as DocumentClassification;
        const isValid = cls === 'Valid Resume';
        // Guardrail: never accept < 25 words even if AI says Valid Resume
        if (isValid && signals.wordCount < 25) {
          return {
            valid: false,
            classification: 'Insufficient Resume Information',
            confidence: 0.9,
            detectedSections: parsed.detectedSections || signals.detectedSections,
            reasoning: 'Document is too brief to contain reliable resume evidence.',
            userMessage: REJECTION_MESSAGES['Insufficient Resume Information'],
          };
        }
        return {
          valid: isValid,
          classification: cls,
          confidence: Number(parsed.confidence || 0.85),
          detectedSections:
            Array.isArray(parsed.detectedSections) && parsed.detectedSections.length > 0
              ? parsed.detectedSections
              : signals.detectedSections,
          reasoning: parsed.reasoning || heuristic.reasoning,
          userMessage: isValid
            ? 'Valid resume verified.'
            : REJECTION_MESSAGES[cls as Exclude<DocumentClassification, 'Valid Resume'>] ||
              heuristic.userMessage,
        };
      }
    } catch (err: any) {
      console.warn('Gemini document classification fallback triggered:', err?.message || err);
    }
  }

  return heuristic;
}

// =========================================================================
// STAGE 4 & 5: ROLE REQUIREMENTS & EVIDENCE-BASED INTELLIGENT ANALYSIS
// =========================================================================
interface RoleRequirementSpec {
  requirementSource: 'company_database' | 'general_role_expectations';
  requirementSourceNote: string;
  essential: Array<{ skillName: string; description: string }>;
  supporting: Array<{ skillName: string; description: string }>;
  advantage: Array<{ skillName: string; description: string }>;
}

export function resolveRoleAndCompanyRequirements(
  companyName: string,
  targetRole: string
): RoleRequirementSpec {
  const slug = companyName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
  const roleLower = (targetRole || 'Software Engineer').toLowerCase();
  const dbSkills = RAW_COMPANY_SKILLS_MAP[slug];

  // Role-specific specialization rules so different roles against the same resume vary meaningfully!
  const isCybersecurity =
    roleLower.includes('security') ||
    roleLower.includes('cyber') ||
    roleLower.includes('soc') ||
    roleLower.includes('infosec') ||
    roleLower.includes('penetration');
  const isFrontend =
    roleLower.includes('front') ||
    roleLower.includes('ui') ||
    roleLower.includes('ux') ||
    roleLower.includes('react');
  const isDataML =
    roleLower.includes('data') ||
    roleLower.includes('ml') ||
    roleLower.includes('ai') ||
    roleLower.includes('machine learning') ||
    roleLower.includes('scientist');
  const isCloudDevOps =
    roleLower.includes('cloud') ||
    roleLower.includes('devops') ||
    roleLower.includes('sre') ||
    roleLower.includes('platform') ||
    roleLower.includes('infrastructure');
  const isJavaEnterprise = roleLower.includes('java') || roleLower.includes('spring');
  const isMobile =
    roleLower.includes('android') ||
    roleLower.includes('ios') ||
    roleLower.includes('mobile') ||
    roleLower.includes('flutter');

  let roleEssential: Array<{ skillName: string; description: string }> = [];
  let roleSupporting: Array<{ skillName: string; description: string }> = [];
  let roleAdvantage: Array<{ skillName: string; description: string }> = [];

  if (isCybersecurity) {
    roleEssential = [
      { skillName: 'Network Security & Protocols', description: 'TCP/IP, DNS, TLS/SSL, firewalls, packet analysis, and IDS/IPS fundamentals.' },
      { skillName: 'Web Application Security (OWASP Top 10)', description: 'Identifying and mitigating SQLi, XSS, CSRF, broken authentication, and SSRF.' },
      { skillName: 'Linux & Operating System Internals', description: 'Shell scripting, process isolation, permissions, kernel/log auditing, and hardening.' },
      { skillName: 'Vulnerability Assessment & Threat Modeling', description: 'Scanning, CVE triage, secure design reviews, and risk remediation.' },
    ];
    roleSupporting = [
      { skillName: 'Python / Bash Security Scripting', description: 'Automating log analysis, scanning, and incident triage scripts.' },
      { skillName: 'IAM, Cryptography & PKI', description: 'Encryption standards, OAuth2/JWT security, certificate lifecycle management.' },
      { skillName: 'SIEM / Log Monitoring', description: 'Detecting anomalies using Splunk, ELK, or cloud security telemetry.' },
    ];
    roleAdvantage = [
      { skillName: 'Cloud Security (AWS/GCP/Azure IAM)', description: 'Securing IAM policies, VPCs, KMS, and container workloads.' },
      { skillName: 'Security Certifications (CompTIA Security+ / CEH)', description: 'Demonstrated structured security foundations.' },
    ];
  } else if (isFrontend) {
    roleEssential = [
      { skillName: 'JavaScript (ES6+) & TypeScript', description: 'Strong typing, async execution, closures, and browser event loop mastery.' },
      { skillName: 'React / Next.js & Component Architecture', description: 'State management, hooks, modular design, and routing.' },
      { skillName: 'HTML5, CSS3 & Responsive Design', description: 'Accessible semantic markup, Flexbox/Grid, Tailwind CSS, and cross-browser fidelity.' },
      { skillName: 'REST / GraphQL API Integration', description: 'Client-side data fetching, caching, loading/error states, and auth tokens.' },
    ];
    roleSupporting = [
      { skillName: 'Web Performance & Core Web Vitals', description: 'Code splitting, bundle optimization, memoization, and rendering efficiency.' },
      { skillName: 'Frontend Testing (Jest / Vitest / Playwright)', description: 'Unit, component, and end-to-end verification.' },
      { skillName: 'Git & Collaborative Workflows', description: 'Clean commits, PR reviews, and CI checks.' },
    ];
    roleAdvantage = [
      { skillName: 'Accessibility (WCAG / ARIA)', description: 'Keyboard navigation, screen-reader semantics, and contrast standards.' },
      { skillName: 'Design Systems & UI Tooling', description: 'Reusable component tokens and Figma-to-code discipline.' },
    ];
  } else if (isDataML) {
    roleEssential = [
      { skillName: 'Python & Scientific Stack (NumPy / Pandas)', description: 'Vectorized data wrangling, feature engineering, and statistical analysis.' },
      { skillName: 'Machine Learning / Deep Learning (Scikit-learn / PyTorch)', description: 'Model selection, validation splits, regularization, and metric evaluation.' },
      { skillName: 'SQL & Relational Data Modeling', description: 'Complex joins, window functions, aggregations, and analytics queries.' },
      { skillName: 'Probability, Statistics & Linear Algebra', description: 'Hypothesis testing, distributions, bias-variance tradeoff.' },
    ];
    roleSupporting = [
      { skillName: 'Data Visualization & Storytelling', description: 'Clear experiment reports via Matplotlib, Seaborn, or BI tools.' },
      { skillName: 'Model Serving / FastAPI & Docker', description: 'Packaging trained models into reproducible inference services.' },
      { skillName: 'Git & Experiment Tracking', description: 'Reproducible notebooks, MLflow/Weights & Biases.' },
    ];
    roleAdvantage = [
      { skillName: 'Cloud Data Platforms & Distributed Compute', description: 'Spark, BigQuery, Snowflake, or cloud ML pipelines.' },
      { skillName: 'LLM / NLP Foundations', description: 'Embeddings, retrieval, and evaluation pipelines.' },
    ];
  } else if (isCloudDevOps) {
    roleEssential = [
      { skillName: 'Linux & Networking Fundamentals', description: 'DNS, routing, HTTP/TLS, systemd, troubleshooting shell utilities.' },
      { skillName: 'Docker & Kubernetes', description: 'Multi-stage container builds, pods, services, health probes, and deployments.' },
      { skillName: 'Cloud Infrastructure (AWS / GCP / Azure)', description: 'Compute, IAM least privilege, VPC networking, and managed storage.' },
      { skillName: 'CI/CD Automation', description: 'GitHub Actions / Jenkins / GitLab pipelines for build, test, and deployment.' },
    ];
    roleSupporting = [
      { skillName: 'Infrastructure as Code (Terraform / Ansible)', description: 'Declarative provisioning and environment repeatability.' },
      { skillName: 'Python / Bash / Go Scripting', description: 'Automating operational workflows and reliability tooling.' },
      { skillName: 'Observability (Prometheus / Grafana / Logging)', description: 'SLIs/SLOs, alerting, and distributed tracing.' },
    ];
    roleAdvantage = [
      { skillName: 'Security & Secret Management', description: 'Vault, KMS, container scanning, and zero-trust posture.' },
    ];
  } else if (isJavaEnterprise) {
    roleEssential = [
      { skillName: 'Core Java & OOP / Concurrency', description: 'Collections, Streams, multithreading, JVM memory model, and design patterns.' },
      { skillName: 'Spring Boot & RESTful Microservices', description: 'Dependency injection, Spring Data JPA, validation, and exception handling.' },
      { skillName: 'SQL & Relational Databases (PostgreSQL / MySQL)', description: 'Schema normalization, indexing, ACID transactions, and query optimization.' },
      { skillName: 'Data Structures & Algorithms', description: 'Problem-solving efficiency and clean complexity analysis.' },
    ];
    roleSupporting = [
      { skillName: 'Unit & Integration Testing (JUnit / Mockito)', description: 'Automated service verification and mocking.' },
      { skillName: 'Docker & Build Tools (Maven / Gradle)', description: 'Dependency management and containerized execution.' },
      { skillName: 'Git & Code Review Practices', description: 'Version control hygiene in team repositories.' },
    ];
    roleAdvantage = [
      { skillName: 'Messaging & Caching (Kafka / Redis)', description: 'Async event pipelines and low-latency caching.' },
      { skillName: 'Cloud Deployment Basics', description: 'Deploying Spring services on AWS/Azure/GCP.' },
    ];
  } else if (isMobile) {
    roleEssential = [
      { skillName: 'Kotlin / Swift / React Native or Flutter', description: 'Mobile UI lifecycle, state architecture, and platform APIs.' },
      { skillName: 'REST API Integration & Local Persistence', description: 'Async networking, SQLite/Room/CoreData offline caching.' },
      { skillName: 'Data Structures & Object-Oriented Design', description: 'Clean MVVM/MVI modular architecture.' },
    ];
    roleSupporting = [
      { skillName: 'Performance, Memory & Battery Profiling', description: 'Smooth 60fps UI rendering and background task safety.' },
      { skillName: 'Mobile Testing & Git', description: 'UI/unit tests and CI builds.' },
    ];
    roleAdvantage = [
      { skillName: 'Push Notifications, Auth & Store Publishing', description: 'Firebase Cloud Messaging, OAuth, release signing.' },
    ];
  } else {
    // General Software Engineer / Backend / Full-Stack
    roleEssential = [
      { skillName: 'Data Structures & Algorithms', description: 'Problem solving across arrays, trees, graphs, hashing, and time/space tradeoffs.' },
      { skillName: 'Backend / Full-Stack Programming (Java / Python / TypeScript / Go / C++)', description: 'Production-grade modular application logic and clean API design.' },
      { skillName: 'Databases & SQL / Data Modeling', description: 'Relational queries, indexing, transactions, or NoSQL schema design.' },
      { skillName: 'Git & Software Engineering Practices', description: 'Version control, debugging, testing, and collaborative workflows.' },
    ];
    roleSupporting = [
      { skillName: 'REST APIs & System Architecture', description: 'Authentication, error handling, pagination, caching, and scalability.' },
      { skillName: 'Automated Testing', description: 'Unit or integration test coverage for critical logic.' },
      { skillName: 'Docker / Deployment Fundamentals', description: 'Reproducible builds and cloud hosting.' },
    ];
    roleAdvantage = [
      { skillName: 'Cloud Platforms (AWS / GCP / Azure)', description: 'Serverless, managed DBs, or container orchestration.' },
      { skillName: 'Distributed Caching / Messaging (Redis / Kafka)', description: 'High-throughput async architecture patterns.' },
    ];
  }

  // Merge DB company skills if present AND compatible with role, or annotate transparently
  if (dbSkills && dbSkills.length > 0 && !isCybersecurity && !isMobile) {
    const dbHigh = dbSkills
      .filter((s) => s.importanceLevel === 'High')
      .map((s) => ({ skillName: s.skillName, description: s.description }));
    const dbMed = dbSkills
      .filter((s) => s.importanceLevel === 'Medium')
      .map((s) => ({ skillName: s.skillName, description: s.description }));
    const dbLow = dbSkills
      .filter((s) => s.importanceLevel === 'Low')
      .map((s) => ({ skillName: s.skillName, description: s.description }));

    const mergedEssential = mergeUniqueSkills(dbHigh, roleEssential).slice(0, 6);
    const mergedSupporting = mergeUniqueSkills(dbMed, roleSupporting).slice(0, 5);
    const mergedAdvantage = mergeUniqueSkills(dbLow, roleAdvantage).slice(0, 4);

    return {
      requirementSource: 'company_database',
      requirementSourceNote: `Evaluated against AscendIQ's structured skill profile for ${companyName} combined with role expectations for ${targetRole}.`,
      essential: mergedEssential,
      supporting: mergedSupporting,
      advantage: mergedAdvantage,
    };
  }

  return {
    requirementSource: dbSkills ? 'company_database' : 'general_role_expectations',
    requirementSourceNote: dbSkills
      ? `Evaluated using general industry role expectations for ${targetRole} tailored to ${companyName}'s domain (supplementing general company skill records).`
      : `No company-specific rubric for "${companyName}" is in the local database; evaluated transparently using general industry expectations for a ${targetRole} role at similar organizations.`,
    essential: roleEssential,
    supporting: roleSupporting,
    advantage: roleAdvantage,
  };
}

function mergeUniqueSkills(
  primary: Array<{ skillName: string; description: string }>,
  secondary: Array<{ skillName: string; description: string }>
) {
  const seen = new Set<string>();
  const out: Array<{ skillName: string; description: string }> = [];
  for (const item of [...primary, ...secondary]) {
    const k = item.skillName.toLowerCase().trim();
    if (!seen.has(k)) {
      seen.add(k);
      out.push(item);
    }
  }
  return out;
}

// Deterministic evidence-based skill extractor fallback
export function extractStructuredSkillsDeterministic(text: string) {
  const lower = text.toLowerCase();
  const findMatches = (list: string[]) =>
    list.filter((item) => {
      const esc = item.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(?:^|[^a-z0-9])${esc}(?:$|[^a-z0-9])`, 'i');
      return regex.test(lower);
    });

  const programmingLanguages = findMatches([
    'Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Go', 'Golang', 'Rust',
    'SQL', 'Bash', 'PHP', 'Ruby', 'Kotlin', 'Swift', 'HTML', 'CSS', 'C',
  ]);
  const frameworks = findMatches([
    'React', 'Next.js', 'Angular', 'Vue', 'Node.js', 'Express', 'NestJS', 'Spring Boot',
    'Django', 'Flask', 'FastAPI', 'Tailwind CSS', 'Bootstrap', 'PyTorch', 'TensorFlow',
    'Scikit-learn', 'Pandas', 'NumPy', 'Flutter', 'React Native',
  ]);
  const databases = findMatches([
    'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'Firebase', 'Firestore',
    'DynamoDB', 'Oracle', 'Snowflake', 'BigQuery',
  ]);
  const tools = findMatches([
    'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'Git', 'GitHub', 'GitLab', 'Linux',
    'Jenkins', 'Terraform', 'Nginx', 'Kafka', 'REST', 'GraphQL', 'CI/CD', 'Wireshark',
    'Nmap', 'Burp Suite', 'Metasploit', 'Splunk', 'OWASP', 'JUnit', 'Jest', 'Playwright',
  ]);

  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const education: string[] = [];
  const projects: string[] = [];
  const experience: string[] = [];
  const certifications: string[] = [];

  let activeSection = '';
  for (const line of lines) {
    const ll = line.toLowerCase();
    if (/^(education|academic)/i.test(ll) && line.length < 40) { activeSection = 'edu'; continue; }
    if (/^(projects?|academic projects?|personal projects?)/i.test(ll) && line.length < 40) { activeSection = 'proj'; continue; }
    if (/^(experience|work experience|internships?)/i.test(ll) && line.length < 40) { activeSection = 'exp'; continue; }
    if (/^(certifications?|licenses|achievements?)/i.test(ll) && line.length < 40) { activeSection = 'cert'; continue; }
    if (/^(skills|technical skills|summary|objective)/i.test(ll) && line.length < 40) { activeSection = ''; continue; }

    const cleaned = line.replace(/^[-•*▪●\d.)]+\s*/, '').trim();
    if (cleaned.length < 4) continue;

    if (activeSection === 'edu' || /\b(b\.?tech|b\.?e|bachelor|master|university|cgpa|gpa|college)\b/i.test(ll)) {
      if (education.length < 4 && !education.includes(cleaned)) education.push(cleaned);
    } else if (activeSection === 'proj') {
      if (projects.length < 8 && cleaned.length > 8 && !line.startsWith('*') && !line.startsWith('-')) {
        projects.push(cleaned);
      } else if (projects.length === 0 && cleaned.length > 10) {
        projects.push(cleaned);
      }
    } else if (activeSection === 'exp') {
      if (experience.length < 6) experience.push(cleaned);
    } else if (activeSection === 'cert') {
      if (certifications.length < 6) certifications.push(cleaned);
    }
  }

  const technicalSkills = Array.from(
    new Set([...programmingLanguages, ...frameworks, ...databases, ...tools])
  );

  return {
    technicalSkills,
    programmingLanguages,
    frameworks,
    databases,
    tools,
    certifications,
    projects,
    education,
    experience,
  };
}

function buildEvidenceMapFromText(
  resumeText: string,
  extracted: ReturnType<typeof extractStructuredSkillsDeterministic>
): SkillEvidenceItem[] {
  const lower = resumeText.toLowerCase();
  const lines = resumeText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  // Split approximate project/experience blocks vs skills block
  let projExpText = '';
  let inProjOrExp = false;
  for (const l of lines) {
    if (/^(projects?|experience|work experience|internships?)\b/i.test(l) && l.length < 40) {
      inProjOrExp = true;
      continue;
    }
    if (/^(skills|education|certifications?|achievements?|summary|objective)\b/i.test(l) && l.length < 40) {
      inProjOrExp = false;
      continue;
    }
    if (inProjOrExp) projExpText += ' ' + l.toLowerCase();
  }

  return extracted.technicalSkills.map((skill) => {
    const sLower = skill.toLowerCase();
    const esc = sLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(?:^|[^a-z0-9])${esc}(?:$|[^a-z0-9])`, 'i');

    const inExperience = extracted.experience.some((e) => regex.test(e.toLowerCase()));
    const inProjects =
      extracted.projects.some((p) => regex.test(p.toLowerCase())) || regex.test(projExpText);

    let evidenceLevel: SkillEvidenceItem['evidenceLevel'] = 'Mentioned Only';
    let evidenceSource = 'Listed in skills section without project/work demonstration.';

    if (inExperience) {
      evidenceLevel = 'Demonstrated in Work/Internship';
      evidenceSource = 'Referenced inside work/internship history.';
    } else if (inProjects) {
      evidenceLevel = 'Demonstrated in Project';
      evidenceSource = 'Applied inside project descriptions.';
    } else if (regex.test(lower)) {
      evidenceLevel = 'Mentioned Only';
      evidenceSource = 'Listed in resume skills or summary without concrete implementation context.';
    }

    const category = extracted.programmingLanguages.includes(skill)
      ? 'Programming Language'
      : extracted.frameworks.includes(skill)
      ? 'Framework / Library'
      : extracted.databases.includes(skill)
      ? 'Database'
      : 'Tool / Platform';

    return { skill, category, evidenceLevel, evidenceSource };
  });
}

function deterministicIntelligentAnalysis(
  resumeText: string,
  companyName: string,
  targetRole: string,
  ocrUsed: boolean
): IntelligentResumeAnalysis {
  const companyId = companyName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
  const extracted = extractStructuredSkillsDeterministic(resumeText);
  const evidenceItems = buildEvidenceMapFromText(resumeText, extracted);
  const reqSpec = resolveRoleAndCompanyRequirements(companyName, targetRole);
  const signals = inspectDocumentSignals(resumeText);
  const lower = resumeText.toLowerCase();

  const candidateNameMatch = resumeText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .find((l) => l.length >= 4 && l.length <= 50 && /^[A-Z][a-zA-Z.'-]+(?:\s+[A-Z][a-zA-Z.'-]+){1,3}$/.test(l));
  const candidateName = candidateNameMatch || 'Candidate (Name Not Explicitly Parsed)';

  const hasWorkExp = extracted.experience.length > 0 && !/no (?:work )?experience/i.test(lower);
  const candidateType: 'Fresher / Student' | 'Experienced Candidate' = hasWorkExp
    ? 'Experienced Candidate'
    : 'Fresher / Student';

  const evaluateReq = (skillName: string): CategorizedMissingSkill['resumeStatus'] => {
    const tokens = skillName
      .toLowerCase()
      .split(/[\s/(),+&]+/)
      .filter((t) => t.length >= 2 && !['and', 'the', 'for', 'with', 'core', 'basics', 'fundamentals'].includes(t));

    const matchedEv = evidenceItems.filter((ev) =>
      tokens.some((tok) => ev.skill.toLowerCase().includes(tok) || tok.includes(ev.skill.toLowerCase()))
    );
    if (matchedEv.some((m) => m.evidenceLevel !== 'Mentioned Only')) return 'Demonstrated';
    if (matchedEv.length > 0) return 'Mentioned Only';

    const directHits = tokens.filter((tok) => {
      const esc = tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`(?:^|[^a-z0-9])${esc}(?:$|[^a-z0-9])`, 'i').test(lower);
    });
    if (directHits.length >= Math.max(2, Math.ceil(tokens.length * 0.6))) return 'Partially Demonstrated';
    if (directHits.length >= 1) return 'Mentioned Only';
    return 'Not Found in Resume';
  };

  const matchedSkills: string[] = [];
  const missingSkillsAll: string[] = [];
  const satisfiedRequirements: string[] = [];
  const partiallySatisfiedRequirements: string[] = [];
  const missingRequirements: string[] = [];

  const mapBucket = (
    bucket: Array<{ skillName: string; description: string }>,
    trackMatch: boolean
  ): CategorizedMissingSkill[] => {
    const out: CategorizedMissingSkill[] = [];
    for (const req of bucket) {
      const status = evaluateReq(req.skillName);
      if (status === 'Demonstrated') {
        if (trackMatch) matchedSkills.push(req.skillName);
        satisfiedRequirements.push(`${req.skillName} (supported by project/work context)`);
      } else if (status === 'Partially Demonstrated' || status === 'Mentioned Only') {
        if (trackMatch) matchedSkills.push(req.skillName);
        partiallySatisfiedRequirements.push(`${req.skillName} (${status})`);
        out.push({
          skillName: req.skillName,
          whyItMatters: req.description,
          resumeStatus: status,
          practicalStep: `Back up ${req.skillName} with a concrete bullet showing measurable engineering impact or a dedicated project feature.`,
        });
      } else {
        missingSkillsAll.push(req.skillName);
        missingRequirements.push(req.skillName);
        out.push({
          skillName: req.skillName,
          whyItMatters: req.description,
          resumeStatus: 'Not Found in Resume',
          practicalStep: `Build a small practical artifact or module demonstrating ${req.skillName} for ${targetRole} interviews.`,
        });
      }
    }
    return out;
  };

  const essentialMissing = mapBucket(reqSpec.essential, true);
  const supportingMissing = mapBucket(reqSpec.supporting, true);
  const advantageMissing = mapBucket(reqSpec.advantage, false);

  const essentialTotal = Math.max(1, reqSpec.essential.length);
  const essentialDemonstrated = reqSpec.essential.filter((r) => evaluateReq(r.skillName) === 'Demonstrated').length;
  const essentialPartial = reqSpec.essential.filter((r) => {
    const st = evaluateReq(r.skillName);
    return st === 'Partially Demonstrated' || st === 'Mentioned Only';
  }).length;

  const skillsMatchRatio = (essentialDemonstrated + essentialPartial * 0.5) / essentialTotal;
  const skillsScore = Math.round(25 + skillsMatchRatio * 70);

  const projectCount = extracted.projects.length;
  const projectRelevance = Math.min(95, Math.round(30 + Math.min(projectCount, 3) * 14 + skillsMatchRatio * 28));

  // Fair fresher-friendly experience component: evaluates internships OR project depth without unfairly zeroing freshers
  const experienceScore = hasWorkExp
    ? Math.min(95, 65 + Math.round(skillsMatchRatio * 28))
    : Math.min(82, 48 + Math.min(projectCount, 3) * 8 + (extracted.certifications.length > 0 ? 6 : 0));

  const structurePts =
    (signals.hasContact ? 20 : 0) +
    (signals.hasEducation ? 20 : 0) +
    (signals.hasSkills ? 20 : 0) +
    (signals.hasProjects || signals.hasExperience ? 25 : 0) +
    (signals.wordCount >= 180 ? 15 : Math.round((signals.wordCount / 180) * 15));

  const atsEstimated = Math.max(
    22,
    Math.min(96, Math.round(structurePts * 0.45 + skillsScore * 0.55))
  );
  const jobReadinessScore = Math.max(
    20,
    Math.min(95, Math.round(skillsScore * 0.45 + projectRelevance * 0.3 + experienceScore * 0.25))
  );

  const projectEvaluations: ProjectEvaluationItem[] = extracted.projects.slice(0, 5).map((projTitle) => {
    const techs = extracted.technicalSkills.filter((t) =>
      projTitle.toLowerCase().includes(t.toLowerCase())
    );
    return {
      projectName: projTitle.slice(0, 120),
      technologiesUsed: techs.length > 0 ? techs : ['Not explicitly detailed in project title line'],
      problemSolved: `Built "${projTitle.slice(0, 80)}" addressing software workflow/domain functionality described in the resume.`,
      technicalRelevance: techs.length >= 2 ? 'High' : techs.length === 1 ? 'Medium' : 'Low',
      implementationComplexity: /\b(distributed|microservice|real-time|auth|ml|deep|security|docker|encrypt|api|database)\b/i.test(
        projTitle
      )
        ? 'High'
        : 'Medium',
      practicalApplication: 'Shows hands-on implementation effort; measurable scale/latency outcomes were not explicitly stated.',
      roleRelevance: `Evaluated against ${targetRole} at ${companyName}: ${
        techs.length > 0 ? `uses ${techs.join(', ')}` : 'requires clearer architecture and stack attribution'
      }.`,
      individualContribution: 'Individual vs team ownership not explicitly separated in text.',
      improvementSuggestion: `Add 2 quantified bullets to "${projTitle.slice(0, 50)}" specifying architecture choices, edge cases handled, and measurable impact.`,
    };
  });

  const strengths: Array<{ point: string; evidence: string }> = [];
  const demonstratedSkills = evidenceItems.filter((e) => e.evidenceLevel !== 'Mentioned Only');
  if (demonstratedSkills.length > 0) {
    strengths.push({
      point: `Hands-on technical alignment for ${targetRole}`,
      evidence: `Demonstrated skills in projects/experience: ${demonstratedSkills
        .slice(0, 5)
        .map((d) => d.skill)
        .join(', ')}.`,
    });
  } else if (extracted.technicalSkills.length > 0) {
    strengths.push({
      point: 'Relevant baseline technical vocabulary identified',
      evidence: `Skills listed in resume: ${extracted.technicalSkills.slice(0, 6).join(', ')}.`,
    });
  }
  if (extracted.education.length > 0) {
    strengths.push({
      point: 'Clear academic qualification background',
      evidence: extracted.education[0],
    });
  }
  if (projectCount > 0) {
    strengths.push({
      point: `Demonstrates practical initiative with ${projectCount} listed project(s)`,
      evidence: extracted.projects.slice(0, 2).join('; '),
    });
  }
  if (strengths.length === 0) {
    strengths.push({
      point: 'Readable resume structure parsed successfully',
      evidence: `Sections detected: ${signals.detectedSections.join(', ') || 'Basic candidate text'}.`,
    });
  }

  const weaknessesAndGaps: Array<{ gap: string; reason: string }> = [];
  if (essentialMissing.length > 0) {
    weaknessesAndGaps.push({
      gap: `Missing essential ${targetRole} requirements`,
      reason: `Not clearly evidenced in resume: ${essentialMissing
        .slice(0, 4)
        .map((m) => `${m.skillName} (${m.resumeStatus})`)
        .join(', ')}.`,
    });
  }
  const mentionedOnly = evidenceItems.filter((e) => e.evidenceLevel === 'Mentioned Only');
  if (mentionedOnly.length > 0) {
    weaknessesAndGaps.push({
      gap: 'Skills listed without supporting project or work proof',
      reason: `Mentioned in skills list only without implementation bullets: ${mentionedOnly
        .slice(0, 5)
        .map((m) => m.skill)
        .join(', ')}.`,
    });
  }
  if (projectCount === 0) {
    weaknessesAndGaps.push({
      gap: 'No technical projects identified',
      reason: 'Projects were not detected in the resume, limiting practical verification for technical screening.',
    });
  }
  if (!/\d+%|\d+x|\d+\s*(ms|users|requests)/i.test(lower)) {
    weaknessesAndGaps.push({
      gap: 'Limited quantified engineering impact',
      reason: 'Resume bullets lack measurable metrics (latency, throughput, test coverage, scale, or accuracy).',
    });
  }

  const positiveContributors: string[] = [];
  if (signals.hasContact) positiveContributors.push('Contact identifiers detected');
  if (signals.hasEducation) positiveContributors.push('Structured education section');
  if (signals.hasSkills) positiveContributors.push('Dedicated technical skills keywords');
  if (matchedSkills.length > 0)
    positiveContributors.push(`Matched ${matchedSkills.length} key terms for ${targetRole}`);

  const immediateImprovements: string[] = [
    mentionedOnly.length > 0
      ? `Add concrete implementation bullets for listed skills lacking evidence (${mentionedOnly
          .slice(0, 3)
          .map((m) => m.skill)
          .join(', ')}).`
      : `Quantify your top 2 bullets under Projects/Experience with concrete scale, speed, or accuracy metrics.`,
    !signals.hasContact
      ? 'Ensure email, phone, and GitHub/LinkedIn profile links appear in the top header.'
      : `Tailor your resume summary specifically toward ${companyName}'s ${targetRole} stack.`,
  ];

  const technicalImprovements: string[] =
    essentialMissing.length > 0
      ? essentialMissing.slice(0, 3).map((m) => `${m.skillName}: ${m.practicalStep}`)
      : [`Deepen production architecture & automated testing for ${targetRole} readiness.`];

  const interviewPreparation: string[] = [
    ...reqSpec.essential.slice(0, 2).map((s) => `${s.skillName} fundamentals & scenario questions for ${targetRole}`),
    projectCount > 0
      ? `Deep-dive architecture & tradeoff defense on "${extracted.projects[0].slice(0, 55)}"`
      : `Prepare end-to-end system design walkthroughs tailored to ${companyName}`,
  ];

  return {
    companyId,
    companyName,
    targetRole,
    requirementSource: reqSpec.requirementSource,
    requirementSourceNote: reqSpec.requirementSourceNote,
    candidateProfile: {
      candidateName,
      candidateType,
      experienceLevel: hasWorkExp ? 'Experienced / Internships Present' : 'Fresher / Entry-Level',
      education: extracted.education.length > 0 ? extracted.education : ['Not explicitly parsed'],
      skillsWithEvidence: evidenceItems,
      projects: extracted.projects,
      internshipsOrWork: extracted.experience.length > 0 ? extracted.experience : ['None listed (Fresher profile)'],
      certifications: extracted.certifications.length > 0 ? extracted.certifications : ['Not Found in Resume'],
      achievements: ['Parsed from resume bullets where stated'],
      contactInfoDetected: signals.hasContact,
    },
    atsCompatibility: {
      estimatedScore: atsEstimated,
      isEstimate: true,
      disclaimer:
        'This is an estimated ATS compatibility score based on keyword alignment, section clarity, and evidence depth—not an official employer ATS result.',
      positiveContributors,
      satisfiedRequirements,
      partiallySatisfiedRequirements,
      missingRequirements,
      improvementActions: immediateImprovements,
    },
    jobReadiness: {
      score: jobReadinessScore,
      methodology:
        candidateType === 'Fresher / Student'
          ? 'Computed fairly for a fresher profile weighing essential role skills (45%), hands-on project complexity & stack alignment (30%), and academic/training foundation (25%) without penalizing absence of prior full-time corporate tenure.'
          : 'Computed weighing essential role skill evidence (45%), project relevance (30%), and documented work/internship depth (25%).',
      nonGuaranteeNotice:
        'Readiness scores measure current resume-to-role alignment and do not guarantee shortlisting or selection.',
      suitabilityTier:
        jobReadinessScore >= 78
          ? 'Strong Alignment for Screening'
          : jobReadinessScore >= 58
          ? 'Moderate Alignment — Targeted Upskilling Needed'
          : 'Early Alignment — Foundational Gaps Present',
      fresherFairnessApplied: candidateType === 'Fresher / Student',
    },
    strengths,
    weaknessesAndGaps,
    categorizedMissingSkills: {
      essentialSkills: essentialMissing,
      importantSupportingSkills: supportingMissing,
      additionalAdvantageSkills: advantageMissing,
    },
    projectEvaluations,
    personalizedRoadmap: {
      immediateImprovements,
      technicalImprovements,
      interviewPreparation,
    },
    extractedSkills: extracted,
    matchedSkills,
    missingSkills: missingSkillsAll,
    readinessScore: jobReadinessScore,
    atsScore: atsEstimated,
    skills_match_score: skillsScore,
    project_relevance_score: projectRelevance,
    experience_score: experienceScore,
    ats_score: atsEstimated,
    overall_score: jobReadinessScore,
    strengthsText: strengths.map((s) => `${s.point} — ${s.evidence}`),
    improvements: [...immediateImprovements, ...technicalImprovements].slice(0, 5),
    interview_topics: interviewPreparation,
    analyzedAt: new Date().toISOString(),
    ocrUsed,
  };
}

export async function analyzeCandidateResumeForTarget(params: {
  resumeText: string;
  companyName: string;
  targetRole: string;
  ai: GoogleGenAI | null;
  ocrUsed?: boolean;
}): Promise<IntelligentResumeAnalysis> {
  const { resumeText, companyName, targetRole, ai, ocrUsed = false } = params;
  const baseDeterministic = deterministicIntelligentAnalysis(resumeText, companyName, targetRole, ocrUsed);
  const reqSpec = resolveRoleAndCompanyRequirements(companyName, targetRole);

  if (!ai) {
    return baseDeterministic;
  }

  try {
    const prompt = `Perform a multi-stage, strictly evidence-based resume evaluation.
INPUTS:
- Target Company: "${companyName}"
- Target Role: "${targetRole}"
- Requirement Source Context: "${reqSpec.requirementSourceNote}"
- Essential Requirements: ${JSON.stringify(reqSpec.essential)}
- Important Supporting Requirements: ${JSON.stringify(reqSpec.supporting)}
- Additional Advantage Requirements: ${JSON.stringify(reqSpec.advantage)}

ACTUAL RESUME TEXT (Analyze ONLY what is actually present; NEVER invent skills, projects, metrics, or achievements):
"""
${resumeText.slice(0, 14000)}
"""

STRICT EVALUATION RULES:
1. Extract candidate details ONLY from the text above. Distinguish skill evidence levels accurately:
   - "Demonstrated in Work/Internship"
   - "Demonstrated in Project"
   - "Mentioned Only" (listed in skills without project/experience evidence)
2. Tailor ALL analysis specifically to "${targetRole}" at "${companyName}". Never give generic boilerplate feedback.
3. Fresher fairness: If the candidate is a fresher/student without corporate experience, do NOT harshly penalize them solely for lacking full-time work history; evaluate academic projects, skills, certifications, and learning potential fairly.
4. Sparse resumes: If details are vague or absent, mark status as "Not Found in Resume" or state "Unable to determine from resume text" instead of guessing or inflating scores.
5. Score honestly:
   - atsEstimatedScore (0-100): estimated keyword, formatting & evidence match (NOT an official employer ATS score).
   - jobReadinessScore (0-100): holistic readiness for "${targetRole}" at "${companyName}".
6. Evaluate EVERY project listed in the resume separately (up to 6 projects), assessing technologies used, problem solved, complexity, role relevance, and concrete project-specific improvement suggestions.
7. Categorize missing/weak skills into essentialSkills, importantSupportingSkills, and additionalAdvantageSkills with actionable steps.
8. Provide specific immediateImprovements, technicalImprovements, and interviewPreparation referencing actual items from the resume.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction:
          'You are a Principal Technical Recruiter & Engineering Hiring Panelist. Conduct honest, role-specific, evidence-grounded resume evaluations. Never fabricate missing facts, never use placeholder names, and never penalize freshers solely for lacking corporate tenure when academic projects demonstrate capability.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            candidateName: { type: Type.STRING },
            candidateType: { type: Type.STRING, enum: ['Fresher / Student', 'Experienced Candidate'] },
            experienceLevel: { type: Type.STRING },
            extractedSkills: {
              type: Type.OBJECT,
              properties: {
                technicalSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                programmingLanguages: { type: Type.ARRAY, items: { type: Type.STRING } },
                frameworks: { type: Type.ARRAY, items: { type: Type.STRING } },
                databases: { type: Type.ARRAY, items: { type: Type.STRING } },
                tools: { type: Type.ARRAY, items: { type: Type.STRING } },
                certifications: { type: Type.ARRAY, items: { type: Type.STRING } },
                projects: { type: Type.ARRAY, items: { type: Type.STRING } },
                education: { type: Type.ARRAY, items: { type: Type.STRING } },
                experience: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: [
                'technicalSkills', 'programmingLanguages', 'frameworks', 'databases', 'tools',
                'certifications', 'projects', 'education', 'experience',
              ],
            },
            skillsWithEvidence: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  skill: { type: Type.STRING },
                  category: { type: Type.STRING },
                  evidenceLevel: {
                    type: Type.STRING,
                    enum: ['Demonstrated in Work/Internship', 'Demonstrated in Project', 'Mentioned Only'],
                  },
                  evidenceSource: { type: Type.STRING },
                },
                required: ['skill', 'category', 'evidenceLevel', 'evidenceSource'],
              },
            },
            atsEstimatedScore: { type: Type.INTEGER },
            positiveContributors: { type: Type.ARRAY, items: { type: Type.STRING } },
            satisfiedRequirements: { type: Type.ARRAY, items: { type: Type.STRING } },
            partiallySatisfiedRequirements: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingRequirements: { type: Type.ARRAY, items: { type: Type.STRING } },
            jobReadinessScore: { type: Type.INTEGER },
            skillsMatchScore: { type: Type.INTEGER },
            projectRelevanceScore: { type: Type.INTEGER },
            experienceScore: { type: Type.INTEGER },
            readinessMethodology: { type: Type.STRING },
            suitabilityTier: { type: Type.STRING },
            matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            strengths: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: { point: { type: Type.STRING }, evidence: { type: Type.STRING } },
                required: ['point', 'evidence'],
              },
            },
            weaknessesAndGaps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: { gap: { type: Type.STRING }, reason: { type: Type.STRING } },
                required: ['gap', 'reason'],
              },
            },
            categorizedMissingSkills: {
              type: Type.OBJECT,
              properties: {
                essentialSkills: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      skillName: { type: Type.STRING },
                      whyItMatters: { type: Type.STRING },
                      resumeStatus: {
                        type: Type.STRING,
                        enum: ['Demonstrated', 'Partially Demonstrated', 'Mentioned Only', 'Not Found in Resume'],
                      },
                      practicalStep: { type: Type.STRING },
                    },
                    required: ['skillName', 'whyItMatters', 'resumeStatus', 'practicalStep'],
                  },
                },
                importantSupportingSkills: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      skillName: { type: Type.STRING },
                      whyItMatters: { type: Type.STRING },
                      resumeStatus: {
                        type: Type.STRING,
                        enum: ['Demonstrated', 'Partially Demonstrated', 'Mentioned Only', 'Not Found in Resume'],
                      },
                      practicalStep: { type: Type.STRING },
                    },
                    required: ['skillName', 'whyItMatters', 'resumeStatus', 'practicalStep'],
                  },
                },
                additionalAdvantageSkills: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      skillName: { type: Type.STRING },
                      whyItMatters: { type: Type.STRING },
                      resumeStatus: {
                        type: Type.STRING,
                        enum: ['Demonstrated', 'Partially Demonstrated', 'Mentioned Only', 'Not Found in Resume'],
                      },
                      practicalStep: { type: Type.STRING },
                    },
                    required: ['skillName', 'whyItMatters', 'resumeStatus', 'practicalStep'],
                  },
                },
              },
              required: ['essentialSkills', 'importantSupportingSkills', 'additionalAdvantageSkills'],
            },
            projectEvaluations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  projectName: { type: Type.STRING },
                  technologiesUsed: { type: Type.ARRAY, items: { type: Type.STRING } },
                  problemSolved: { type: Type.STRING },
                  technicalRelevance: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
                  implementationComplexity: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
                  practicalApplication: { type: Type.STRING },
                  roleRelevance: { type: Type.STRING },
                  individualContribution: { type: Type.STRING },
                  improvementSuggestion: { type: Type.STRING },
                },
                required: [
                  'projectName', 'technologiesUsed', 'problemSolved', 'technicalRelevance',
                  'implementationComplexity', 'practicalApplication', 'roleRelevance',
                  'individualContribution', 'improvementSuggestion',
                ],
              },
            },
            personalizedRoadmap: {
              type: Type.OBJECT,
              properties: {
                immediateImprovements: { type: Type.ARRAY, items: { type: Type.STRING } },
                technicalImprovements: { type: Type.ARRAY, items: { type: Type.STRING } },
                interviewPreparation: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ['immediateImprovements', 'technicalImprovements', 'interviewPreparation'],
            },
          },
          required: [
            'candidateName', 'candidateType', 'experienceLevel', 'extractedSkills',
            'skillsWithEvidence', 'atsEstimatedScore', 'positiveContributors',
            'satisfiedRequirements', 'partiallySatisfiedRequirements', 'missingRequirements',
            'jobReadinessScore', 'skillsMatchScore', 'projectRelevanceScore', 'experienceScore',
            'readinessMethodology', 'suitabilityTier', 'matchedSkills', 'missingSkills',
            'strengths', 'weaknessesAndGaps', 'categorizedMissingSkills', 'projectEvaluations',
            'personalizedRoadmap',
          ],
        },
      },
    });

    if (response.text) {
      const parsed = JSON.parse(response.text.trim());
      const clamp = (v: any, fallback: number) => {
        const n = Number(v);
        return Number.isFinite(n) ? Math.max(5, Math.min(98, Math.round(n))) : fallback;
      };

      const atsEstimated = clamp(parsed.atsEstimatedScore, baseDeterministic.atsCompatibility.estimatedScore);
      const readinessScore = clamp(parsed.jobReadinessScore, baseDeterministic.jobReadiness.score);
      const extSkills = parsed.extractedSkills || baseDeterministic.extractedSkills;

      return {
        ...baseDeterministic,
        candidateProfile: {
          ...baseDeterministic.candidateProfile,
          candidateName: parsed.candidateName || baseDeterministic.candidateProfile.candidateName,
          candidateType: parsed.candidateType || baseDeterministic.candidateProfile.candidateType,
          experienceLevel: parsed.experienceLevel || baseDeterministic.candidateProfile.experienceLevel,
          education: extSkills.education?.length ? extSkills.education : baseDeterministic.candidateProfile.education,
          skillsWithEvidence: parsed.skillsWithEvidence?.length
            ? parsed.skillsWithEvidence
            : baseDeterministic.candidateProfile.skillsWithEvidence,
          projects: extSkills.projects || baseDeterministic.candidateProfile.projects,
          internshipsOrWork: extSkills.experience?.length
            ? extSkills.experience
            : baseDeterministic.candidateProfile.internshipsOrWork,
          certifications: extSkills.certifications?.length
            ? extSkills.certifications
            : ['Not Found in Resume'],
        },
        atsCompatibility: {
          estimatedScore: atsEstimated,
          isEstimate: true,
          disclaimer: baseDeterministic.atsCompatibility.disclaimer,
          positiveContributors: parsed.positiveContributors?.length
            ? parsed.positiveContributors
            : baseDeterministic.atsCompatibility.positiveContributors,
          satisfiedRequirements: parsed.satisfiedRequirements || [],
          partiallySatisfiedRequirements: parsed.partiallySatisfiedRequirements || [],
          missingRequirements: parsed.missingRequirements || [],
          improvementActions: parsed.personalizedRoadmap?.immediateImprovements || [],
        },
        jobReadiness: {
          score: readinessScore,
          methodology: parsed.readinessMethodology || baseDeterministic.jobReadiness.methodology,
          nonGuaranteeNotice: baseDeterministic.jobReadiness.nonGuaranteeNotice,
          suitabilityTier: parsed.suitabilityTier || baseDeterministic.jobReadiness.suitabilityTier,
          fresherFairnessApplied: parsed.candidateType === 'Fresher / Student',
        },
        strengths: parsed.strengths?.length ? parsed.strengths : baseDeterministic.strengths,
        weaknessesAndGaps: parsed.weaknessesAndGaps?.length
          ? parsed.weaknessesAndGaps
          : baseDeterministic.weaknessesAndGaps,
        categorizedMissingSkills: parsed.categorizedMissingSkills || baseDeterministic.categorizedMissingSkills,
        projectEvaluations: parsed.projectEvaluations || baseDeterministic.projectEvaluations,
        personalizedRoadmap: parsed.personalizedRoadmap || baseDeterministic.personalizedRoadmap,
        extractedSkills: extSkills,
        matchedSkills: parsed.matchedSkills || baseDeterministic.matchedSkills,
        missingSkills: parsed.missingSkills || baseDeterministic.missingSkills,
        readinessScore,
        atsScore: atsEstimated,
        skills_match_score: clamp(parsed.skillsMatchScore, baseDeterministic.skills_match_score),
        project_relevance_score: clamp(parsed.projectRelevanceScore, baseDeterministic.project_relevance_score),
        experience_score: clamp(parsed.experienceScore, baseDeterministic.experience_score),
        ats_score: atsEstimated,
        overall_score: readinessScore,
        strengthsText: (parsed.strengths || baseDeterministic.strengths).map(
          (s: any) => `${s.point} — ${s.evidence}`
        ),
        improvements: [
          ...(parsed.personalizedRoadmap?.immediateImprovements || []),
          ...(parsed.personalizedRoadmap?.technicalImprovements || []),
        ].slice(0, 6),
        interview_topics:
          parsed.personalizedRoadmap?.interviewPreparation || baseDeterministic.interview_topics,
        analyzedAt: new Date().toISOString(),
        ocrUsed,
      };
    }
  } catch (err: any) {
    console.warn('Gemini intelligent resume analysis failed, using evidence-based deterministic engine:', err?.message || err);
  }

  return baseDeterministic;
}

// Adapter converting IntelligentResumeAnalysis into the shape expected by ResumeAuditor.tsx
export function buildAuditReportFromIntelligentAnalysis(analysis: IntelligentResumeAnalysis) {
  const {
    candidateProfile,
    atsCompatibility,
    jobReadiness,
    strengths,
    weaknessesAndGaps,
    categorizedMissingSkills,
    projectEvaluations,
    personalizedRoadmap,
    extractedSkills,
    matchedSkills,
    missingSkills,
  } = analysis;

  const allMissingDetailed = [
    ...categorizedMissingSkills.essentialSkills.map((s) => ({ ...s, priority: 'High' as const })),
    ...categorizedMissingSkills.importantSupportingSkills.map((s) => ({ ...s, priority: 'Medium' as const })),
    ...categorizedMissingSkills.additionalAdvantageSkills.map((s) => ({ ...s, priority: 'Low' as const })),
  ].map((s) => ({
    skillName: s.skillName,
    whyValued: `${s.whyItMatters} (Current resume status: ${s.resumeStatus})`,
    interviewUsage: `Assessed in ${analysis.targetRole} technical screening and architecture discussions at ${analysis.companyName}.`,
    priority: s.priority,
    learningTime: s.priority === 'High' ? '2–3 weeks' : '1–2 weeks',
    recommendedProject: s.practicalStep,
  }));

  const makeScoreDetail = (score: number, reason: string, evidence: string[]) => ({
    score,
    reason,
    evidence: evidence.length > 0 ? evidence : ['Evaluated directly from uploaded resume text'],
  });

  const demonstratedEvidence = candidateProfile.skillsWithEvidence
    .filter((s) => s.evidenceLevel !== 'Mentioned Only')
    .map((s) => `${s.skill}: ${s.evidenceLevel}`);
  const mentionedOnlyEvidence = candidateProfile.skillsWithEvidence
    .filter((s) => s.evidenceLevel === 'Mentioned Only')
    .map((s) => s.skill);

  return {
    validation: {
      valid: true,
      classification: 'Valid Resume' as const,
      ocrUsed: Boolean(analysis.ocrUsed),
    },
    requirementSource: analysis.requirementSource,
    requirementSourceNote: analysis.requirementSourceNote,
    atsDisclaimer: atsCompatibility.disclaimer,
    readinessMethodology: jobReadiness.methodology,
    nonGuaranteeNotice: jobReadiness.nonGuaranteeNotice,
    skillsWithEvidence: candidateProfile.skillsWithEvidence,
    categorizedMissingSkills,
    projectEvaluations,
    personalizedRoadmap,
    weaknessesAndGaps,
    candidate_details: {
      candidateName: candidateProfile.candidateName,
      education: candidateProfile.education.join(' | ') || 'Not Found in Resume',
      experienceLevel: candidateProfile.experienceLevel,
      technicalSkills: extractedSkills.technicalSkills || [],
      programmingLanguages: extractedSkills.programmingLanguages || [],
      frameworksAndTools: [
        ...(extractedSkills.frameworks || []),
        ...(extractedSkills.tools || []),
      ],
      projects: extractedSkills.projects || [],
      certifications:
        candidateProfile.certifications.length > 0
          ? candidateProfile.certifications.join(', ')
          : 'Not Found in Resume',
      internships:
        candidateProfile.internshipsOrWork.length > 0
          ? candidateProfile.internshipsOrWork.join('; ')
          : 'Not Found in Resume',
      achievements:
        candidateProfile.achievements.length > 0
          ? candidateProfile.achievements.join('; ')
          : 'Not Found in Resume',
    },
    overview: {
      company_alignment: analysis.requirementSourceNote,
      strongest_areas: strengths.map((s) => `${s.point} (${s.evidence})`).join(' | '),
      weakest_technical_areas:
        weaknessesAndGaps.map((w) => `${w.gap}: ${w.reason}`).join(' | ') ||
        'No critical structural weaknesses spotted.',
      missing_core_skills:
        categorizedMissingSkills.essentialSkills.map((s) => s.skillName).join(', ') ||
        'All essential core areas covered',
      project_missing_skills:
        projectEvaluations.length > 0
          ? `${projectEvaluations.length} project(s) evaluated individually below.`
          : 'No projects detected in resume text.',
      unsupported_skills:
        mentionedOnlyEvidence.length > 0
          ? `Listed in skills section without project/work demonstration: ${mentionedOnlyEvidence.join(', ')}`
          : 'All listed technical skills have contextual project or experience backing.',
      next_priorities: personalizedRoadmap.immediateImprovements.join(' | '),
      suitability_tier: jobReadiness.suitabilityTier,
      readiness_estimation: `${jobReadiness.score}% estimated readiness (${jobReadiness.nonGuaranteeNotice})`,
      full_narrative: `${analysis.requirementSourceNote} ${jobReadiness.methodology}`,
    },
    scores: {
      skills_match: makeScoreDetail(
        analysis.skills_match_score,
        `Based on ${matchedSkills.length} aligned competencies vs ${missingSkills.length} missing gaps for ${analysis.targetRole}.`,
        demonstratedEvidence
      ),
      project_relevance: makeScoreDetail(
        analysis.project_relevance_score,
        `Evaluated across ${projectEvaluations.length} individual project(s) for relevance to ${analysis.companyName} (${analysis.targetRole}).`,
        projectEvaluations.map((p) => `${p.projectName} — Relevance: ${p.technicalRelevance}`)
      ),
      experience: makeScoreDetail(
        analysis.experience_score,
        jobReadiness.fresherFairnessApplied
          ? 'Fresher fairness active: projects & academic work assessed without unfairly penalizing lack of prior full-time employment.'
          : 'Assessed from documented internship and work history.',
        candidateProfile.internshipsOrWork
      ),
      resume_completeness: makeScoreDetail(
        atsCompatibility.estimatedScore,
        atsCompatibility.disclaimer,
        atsCompatibility.positiveContributors
      ),
      ats_compatibility: makeScoreDetail(
        atsCompatibility.estimatedScore,
        atsCompatibility.disclaimer,
        atsCompatibility.satisfiedRequirements
      ),
      overall_employability: makeScoreDetail(
        jobReadiness.score,
        jobReadiness.methodology,
        strengths.map((s) => s.point)
      ),
      ats_resume_score: makeScoreDetail(
        atsCompatibility.estimatedScore,
        atsCompatibility.disclaimer,
        atsCompatibility.positiveContributors
      ),
      company_readiness_score: makeScoreDetail(
        jobReadiness.score,
        jobReadiness.nonGuaranteeNotice,
        atsCompatibility.satisfiedRequirements
      ),
      technical_skills_match_percent: makeScoreDetail(
        analysis.skills_match_score,
        `Matched ${matchedSkills.length} role expectations; ${atsCompatibility.partiallySatisfiedRequirements.length} partial.`,
        matchedSkills
      ),
      project_relevance_score: makeScoreDetail(
        analysis.project_relevance_score,
        `Assessed project stack and problem depth across ${projectEvaluations.length} projects.`,
        projectEvaluations.map((p) => p.projectName)
      ),
      resume_quality_score: makeScoreDetail(
        atsCompatibility.estimatedScore,
        'Structure, evidence clarity, and quantified outcomes assessment.',
        atsCompatibility.improvementActions
      ),
      coding_readiness_score: makeScoreDetail(
        analysis.skills_match_score,
        'Algorithmic, language, and technical implementation depth.',
        extractedSkills.programmingLanguages
      ),
      interview_readiness_score: makeScoreDetail(
        jobReadiness.score,
        jobReadiness.methodology,
        personalizedRoadmap.interviewPreparation
      ),
      overall_hiring_confidence: makeScoreDetail(
        jobReadiness.score,
        jobReadiness.suitabilityTier,
        strengths.map((s) => `${s.point}: ${s.evidence}`)
      ),
    },
    skill_gaps: missingSkills,
    strengths: analysis.strengthsText,
    recommendations: {
      high_priority: personalizedRoadmap.immediateImprovements.map((rec) => ({
        recommendation: rec,
        expected_impact: 'Directly strengthens evidence clarity and estimated ATS compatibility.',
      })),
      medium_priority: personalizedRoadmap.technicalImprovements.map((rec) => ({
        recommendation: rec,
        expected_impact: `Closes practical technical gaps for ${analysis.targetRole} at ${analysis.companyName}.`,
      })),
      low_priority: personalizedRoadmap.interviewPreparation.map((rec) => ({
        recommendation: rec,
        expected_impact: 'Builds targeted interview readiness.',
      })),
    },
    missing_skills_detailed: allMissingDetailed,
    unrelated_technologies: [],
    interview_preparation: {
      topics: personalizedRoadmap.interviewPreparation,
      coding_questions: categorizedMissingSkills.essentialSkills
        .slice(0, 3)
        .map((s) => `Practical scenario & deep dive on ${s.skillName} for ${analysis.targetRole}`),
      company_tips: [
        analysis.requirementSourceNote,
        ...personalizedRoadmap.immediateImprovements.slice(0, 2),
      ],
      readiness_percentage: jobReadiness.score,
    },
  };
}

import path from 'path';
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import mammoth from 'mammoth';
import { GoogleGenAI, Type } from '@google/genai';

export const GEMINI_MODEL = 'gemini-4-hydrogen';

const getRequire = () => {
  if (typeof require !== 'undefined') {
    return require;
  }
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
    fallbackUrl = pathToFileURL(path.join(process.cwd(), 'server.cjs')).href;
  }
  return createRequire(fallbackUrl);
};

const requireFn = getRequire();
const pdfParseMod = requireFn('pdf-parse');
const {
  PDFParse,
  PasswordException,
  InvalidPDFException,
  FormatError,
  VerbosityLevel
} = pdfParseMod;

export class ResumeValidationError extends Error {
  statusCode: number;
  code: string;

  constructor(message: string, statusCode = 400, code = 'INVALID_RESUME') {
    super(message);
    this.name = 'ResumeValidationError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

export interface ResumeValidationDetails {
  isResume: boolean;
  confidence: number;
  documentType: string;
  detectedIndicators: string[];
  reason: string;
}

export interface ProcessedResumeResult extends ResumeValidationDetails {
  isValidResume: boolean;
  extractedText: string;
  fileType: 'pdf' | 'docx';
  extractionMethod: 'pdf-text' | 'pdf-ocr-gemini' | 'docx-mammoth';
  pageCount?: number;
}

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const PDF_MIME_TYPES = new Set([
  'application/pdf',
  'application/x-pdf',
  'application/acrobat',
  'applications/vnd.pdf',
  'text/pdf',
  'text/x-pdf'
]);

const DOCX_MIME_TYPES = new Set([
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
  'application/vnd.ms-word.document.macroenabled.12'
]);

const GENERIC_BINARY_MIMES = new Set([
  '',
  'application/octet-stream',
  'binary/octet-stream',
  'application/zip',
  'application/x-zip-compressed'
]);

/**
 * Validates file size, extension, MIME type, and binary magic bytes.
 */
export function detectAndValidateFileFormat(
  buffer: Buffer,
  originalName = '',
  mimeType = ''
): 'pdf' | 'docx' {
  if (!buffer || buffer.length === 0) {
    throw new ResumeValidationError(
      'The uploaded file is empty (0 bytes). Please upload a valid PDF or DOCX resume.',
      400,
      'EMPTY_FILE'
    );
  }

  if (buffer.length > MAX_FILE_SIZE_BYTES) {
    throw new ResumeValidationError(
      'File size exceeds the 10 MB limit. Please upload a smaller PDF or DOCX resume.',
      400,
      'FILE_TOO_LARGE'
    );
  }

  const ext = path.extname(originalName || '').toLowerCase().replace('.', '').trim();
  const mime = (mimeType || '').toLowerCase().split(';')[0].trim();

  if (ext === 'doc' && !DOCX_MIME_TYPES.has(mime)) {
    throw new ResumeValidationError(
      'Legacy .doc files are not supported. Please save your resume as a PDF (.pdf) or DOCX (.docx) file.',
      400,
      'UNSUPPORTED_FORMAT'
    );
  }

  let detectedType: 'pdf' | 'docx' | null = null;

  if (ext === 'pdf' || PDF_MIME_TYPES.has(mime)) {
    detectedType = 'pdf';
  } else if (
    ext === 'docx' ||
    mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    detectedType = 'docx';
  } else if (!ext && GENERIC_BINARY_MIMES.has(mime)) {
    // Sniff magic bytes when filename lacks an extension and browser sent generic binary MIME
    const head = buffer.subarray(0, Math.min(buffer.length, 1024));
    if (head.includes(Buffer.from('%PDF-'))) {
      detectedType = 'pdf';
    } else if (
      buffer.length >= 4 &&
      buffer[0] === 0x50 &&
      buffer[1] === 0x4b &&
      (buffer[2] === 0x03 || buffer[2] === 0x05) &&
      (buffer[3] === 0x04 || buffer[3] === 0x06)
    ) {
      detectedType = 'docx';
    }
  }

  if (!detectedType) {
    throw new ResumeValidationError(
      `Unsupported file format${ext ? ` (.${ext})` : ''}. Please upload your resume in PDF (.pdf) or Word (.docx) format.`,
      400,
      'UNSUPPORTED_FORMAT'
    );
  }

  // Cross-check MIME vs extension mismatch when an explicit non-generic MIME is supplied
  if (
    detectedType === 'pdf' &&
    mime &&
    !PDF_MIME_TYPES.has(mime) &&
    !GENERIC_BINARY_MIMES.has(mime)
  ) {
    // E.g. image/png renamed to resume.pdf
    const head = buffer.subarray(0, Math.min(buffer.length, 1024));
    if (!head.includes(Buffer.from('%PDF-'))) {
      throw new ResumeValidationError(
        `Unsupported or mismatched file format (${mime}). Please upload a genuine PDF or DOCX resume.`,
        400,
        'UNSUPPORTED_FORMAT'
      );
    }
  }

  // Verify binary magic bytes
  if (detectedType === 'pdf') {
    const head = buffer.subarray(0, Math.min(buffer.length, 1024));
    if (!head.includes(Buffer.from('%PDF-'))) {
      throw new ResumeValidationError(
        'The uploaded PDF file appears corrupted or is not a genuine PDF document (missing %PDF- signature). Please export a valid PDF and try again.',
        400,
        'CORRUPTED_PDF'
      );
    }
  } else if (detectedType === 'docx') {
    const isZipHeader =
      buffer.length >= 4 &&
      buffer[0] === 0x50 &&
      buffer[1] === 0x4b &&
      (buffer[2] === 0x03 || buffer[2] === 0x05) &&
      (buffer[3] === 0x04 || buffer[3] === 0x06);

    if (!isZipHeader) {
      throw new ResumeValidationError(
        'The uploaded DOCX file appears corrupted or is not a valid Word document.',
        400,
        'CORRUPTED_DOCX'
      );
    }
  }

  return detectedType;
}

/**
 * Strips pdf-parse v2 pagination footers ("-- 1 of 2 --") and normalizes whitespace.
 */
export function cleanExtractedText(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/\u0000/g, '')
    .replace(/^\s*--\s*\d+\s+of\s+\d+\s*--\s*$/gm, '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function getTextQualityStats(text: string) {
  const cleaned = cleanExtractedText(text);
  const alnumChars = (cleaned.match(/[a-zA-Z0-9]/g) || []).length;
  const words = cleaned.split(/\s+/).filter(w => /[a-zA-Z0-9]/.test(w));
  const cidCount = (cleaned.match(/\(cid:\d+\)/gi) || []).length;
  const replacementCount = (cleaned.match(/\uFFFD/g) || []).length;
  const isGarbled =
    (cidCount >= 5 && words.length < 40) ||
    (replacementCount > 15 && replacementCount > alnumChars * 0.2);

  return {
    cleaned,
    alnumChars,
    wordCount: words.length,
    isGarbled
  };
}

function pdfLikelyHasImagesOrDrawings(buffer: Buffer, imageCountFromParser = 0): boolean {
  if (imageCountFromParser > 0) return true;
  const rawLatin = buffer.toString('latin1');
  return /\/Subtype\s*\/Image\b/i.test(rawLatin) || /\/XObject\b/i.test(rawLatin);
}

function classifyPdfParseError(err: unknown): ResumeValidationError {
  const e: any = err || {};
  const msg = String(e.message || e || '');
  const name = String(e.name || '');

  if (
    (PasswordException && err instanceof PasswordException) ||
    name === 'PasswordException' ||
    /password|encrypted|security handler/i.test(msg)
  ) {
    return new ResumeValidationError(
      'This PDF is password-protected or encrypted. Please remove the password protection and upload an unlocked PDF resume.',
      400,
      'PASSWORD_PROTECTED_PDF'
    );
  }

  if (
    (InvalidPDFException && err instanceof InvalidPDFException) ||
    (FormatError && err instanceof FormatError) ||
    name === 'InvalidPDFException' ||
    name === 'FormatError' ||
    /invalid pdf|corrupt|malformed|xref|bad stream|flate|zlib|unexpected end|trailer|catalog|root object|missing pdf/i.test(msg)
  ) {
    return new ResumeValidationError(
      'The uploaded PDF appears to be corrupted or unreadable. Please re-export or save a fresh copy of your PDF resume and try again.',
      400,
      'CORRUPTED_PDF'
    );
  }

  return new ResumeValidationError(
    `Could not read the uploaded PDF document (${msg || 'unknown PDF error'}). Please verify the file is not corrupted.`,
    400,
    'CORRUPTED_PDF'
  );
}

/**
 * Multi-indicator structural heuristic validator used when Gemini AI is unavailable
 * or encounters a transient upstream error. Evaluates holistically across independent
 * resume signal groups (explicitly welcoming fresher resumes and non-standard layouts).
 */
export function evaluateResumeHeuristics(text: string): ResumeValidationDetails {
  const cleaned = cleanExtractedText(text);
  const lower = cleaned.toLowerCase();
  const words = cleaned.split(/\s+/).filter(w => /[a-zA-Z0-9]/.test(w));

  if (words.length < 15) {
    return {
      isResume: false,
      confidence: 90,
      documentType: 'Insufficient Text Document',
      detectedIndicators: [],
      reason: 'Not a valid resume: The document contains too little readable text to be a resume.'
    };
  }

  const indicators: string[] = [];

  // 1. Personal / Contact / Identity indicators
  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(cleaned);
  const hasPhone = /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}|\d{10})/.test(cleaned);
  const hasProfileLink = /(?:linkedin\.com|github\.com|gitlab\.com|behance\.net|dribbble\.com|kaggle\.com|leetcode\.com|portfolio)/i.test(lower);
  const firstLines = cleaned.split('\n').slice(0, 5).join(' ');
  const hasNameLikeHeader = /\b[A-Z][a-z]{1,20}\s+[A-Z][a-z]{1,20}\b/.test(firstLines);
  if (hasEmail || hasPhone || hasProfileLink || (hasNameLikeHeader && (hasEmail || hasPhone || hasProfileLink))) {
    indicators.push('personal_details');
  } else if (hasNameLikeHeader && words.length < 1200) {
    // Weak identity signal if no email/phone/links, count separately below
    indicators.push('candidate_header');
  }

  // 2. Education indicators (crucial for freshers)
  const eduRegex = /\b(university|college|institute|school|academy|bachelor|master|b\.?\s?tech|b\.?\s?e\.?|b\.?\s?sc|b\.?\s?s\.?|m\.?\s?tech|m\.?\s?sc|m\.?\s?s\.?|m\.?\s?c\.?\s?a\.?|b\.?\s?c\.?\s?a\.?|mba|ph\.?\s?d|diploma|cgpa|gpa|coursework|graduat|degree|computer science|engineering|academic|education)\b/i;
  if (eduRegex.test(lower)) {
    indicators.push('education');
  }

  // 3. Skills / Competencies / Toolbox indicators
  const skillsHeadingRegex = /\b(skills|technical skills|core competencies|competencies|technologies|tech stack|tools|toolbox|frameworks|languages|proficiencies|expertise|programming|areas of interest)\b/i;
  const techTokens = [
    'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'golang', 'rust', 'sql', 'html', 'css',
    'react', 'angular', 'vue', 'next.js', 'node.js', 'express', 'django', 'flask', 'spring boot',
    'postgresql', 'mysql', 'mongodb', 'redis', 'firebase', 'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'git',
    'figma', 'tableau', 'power bi', 'excel', 'pandas', 'numpy', 'tensorflow', 'pytorch', 'linux', 'rest api', 'graphql',
    'autocad', 'solidworks', 'matlab', 'salesforce', 'seo', 'accounting', 'financial modeling'
  ];
  const matchedSkillTokens = techTokens.filter(t => lower.includes(t));
  if (skillsHeadingRegex.test(lower) || matchedSkillTokens.length >= 3) {
    indicators.push('skills');
  }

  // 4. Projects / Work Experience / Internships / Action-Oriented Bullets
  const experienceProjectHeadingRegex = /\b(experience|work history|employment|internship|intern|projects|personal projects|academic projects|capstone|selected works|portfolio|volunteer|hackathon|freelance|career history|career profile)\b/i;
  const actionVerbMatches = (lower.match(/\b(developed|built|designed|implemented|engineered|created|architected|managed|led|launched|deployed|optimized|automated|researched|analyzed|collaborated|delivered|maintained|spearheaded|trained)\b/g) || []).length;
  if (experienceProjectHeadingRegex.test(lower) || actionVerbMatches >= 3) {
    indicators.push('experience_or_projects');
  }

  // 5. Certifications / Achievements / Summary / Career Timeline
  const credentialRegex = /\b(certificat|certified|awards|honors|achievements|publications|summary|objective|about me|profile|extracurricular)\b/i;
  const dateRangeRegex = /\b(?:19|20)\d{2}\s*(?:-|–|—|to)\s*(?:(?:19|20)\d{2}|present|current|ongoing)\b/i;
  if (credentialRegex.test(lower) || dateRangeRegex.test(lower)) {
    indicators.push('credentials_or_timeline');
  }

  // Strong non-resume document signals (invoices, bills, textbooks, contracts, academic papers, code dumps)
  const nonResumeSignals = [
    /\binvoice\s*(?:#|no|number|date)\b/i,
    /\bbill\s+to\b/i,
    /\b(?:subtotal|total\s+due|amount\s+due|balance\s+due|tax\s+id|gstin)\b/i,
    /\bterms\s+and\s+conditions\b/i,
    /\btable\s+of\s+contents\b/i,
    /\bchapter\s+\d+\b/i,
    /\blorem\s+ipsum\b/i,
    /\bboarding\s+pass\b|\bpnr\b|\bitinerary\b/i,
    /\bwhereas\b[\s\S]{0,200}\bhereby\b/i,
    /\bdoi:\s*10\.\d{4,}/i
  ];
  const nonResumeHits = nonResumeSignals.filter(rx => rx.test(cleaned)).length;

  const strongIndicators = indicators.filter(i => i !== 'candidate_header');

  // Decision logic:
  // If strong non-resume document markers dominate without rich resume structure -> reject
  if (nonResumeHits >= 2 && strongIndicators.length < 4) {
    return {
      isResume: false,
      confidence: 88,
      documentType: 'Non-Resume Document (Invoice/Contract/Article)',
      detectedIndicators: indicators,
      reason: 'Not a valid resume: The uploaded document appears to be an invoice, article, contract, or general document rather than a candidate resume or CV.'
    };
  }

  if (nonResumeHits >= 1 && strongIndicators.length < 3) {
    return {
      isResume: false,
      confidence: 82,
      documentType: 'Non-Resume Document',
      detectedIndicators: indicators,
      reason: 'Not a valid resume: The uploaded file matches a general document format rather than a structured resume or CV.'
    };
  }

  // Require at least 2 strong resume indicator categories (e.g., education + skills, personal_details + education, etc.)
  // Freshers with personal_details + education + skills + projects easily hit 3-4!
  if (strongIndicators.length >= 2) {
    return {
      isResume: true,
      confidence: Math.min(95, 65 + strongIndicators.length * 7),
      documentType: 'Candidate Resume',
      detectedIndicators: indicators,
      reason: `Valid resume detected with indicators: ${indicators.join(', ')}.`
    };
  }

  return {
    isResume: false,
    confidence: 80,
    documentType: 'Unrecognized / Non-Resume Document',
    detectedIndicators: indicators,
    reason: 'Not a valid resume: Could not identify sufficient resume sections (such as personal contact details, education, skills, projects, certifications, or work experience). Please upload a genuine resume.'
  };
}

/**
 * Calls Gemini multimodal (`gemini-4-hydrogen`) to perform OCR and validate a scanned/image-only PDF.
 */
async function ocrAndValidatePdfWithGemini(
  buffer: Buffer,
  ai: GoogleGenAI
): Promise<{
  hasReadableContent: boolean;
  extractedText: string;
  validation: ResumeValidationDetails;
}> {
  const base64Pdf = buffer.toString('base64');

  const prompt = `You are a high-precision OCR engine and resume document classifier.
Inspect ALL pages of the attached PDF (including scanned images, photos, embedded graphics, multi-column layouts, or custom vector fonts).

Tasks:
1. Perform full OCR and extract ALL readable text faithfully (name, contact info, summary, education, skills, projects, internships, experience, certifications, awards, etc.). Do NOT invent or hallucinate anything not visible in the document.
2. Determine if the PDF contains readable text/content ("hasReadableContent"). If the pages are completely blank or unreadable noise, set "hasReadableContent" to false.
3. Holistically determine whether the document is a genuine candidate resume or CV ("isResume"):
   - Recognize ALL resume formats and layouts (two-column, sidebar, creative, academic CV, chronological, functional, minimal, non-standard section headers).
   - Identify resumes using multiple indicators: personal/contact details, education, skills/tools, projects/portfolio, work experience/internships, certifications/achievements, summary/objective.
   - CRITICAL: Do NOT reject fresher, student, or entry-level resumes just because they lack work experience. If a document presents a candidate's education, skills, and/or projects/contact details, it IS a valid resume.
   - Do NOT require specific literal keywords like "Resume", "CV", or "Work Experience".
   - Reject non-resume documents (invoices, receipts, textbooks, lecture slides, research papers without CV structure, bank statements, contracts, tickets, random articles, blank pages).
   - Provide a clear, user-friendly "reason". If "isResume" is false, explain what kind of document it appears to be and why it is not a valid resume.`;

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'application/pdf',
            data: base64Pdf
          }
        },
        { text: prompt }
      ]
    },
    config: {
      systemInstruction:
        'You are an expert OCR extractor and holistic resume validator. Extract visible text accurately and classify resumes fairly across fresher, experienced, and unconventional layouts. Return strictly valid JSON.',
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          hasReadableContent: { type: Type.BOOLEAN },
          extractedText: { type: Type.STRING },
          isResume: { type: Type.BOOLEAN },
          confidence: { type: Type.INTEGER },
          documentType: { type: Type.STRING },
          detectedIndicators: { type: Type.ARRAY, items: { type: Type.STRING } },
          reason: { type: Type.STRING }
        },
        required: [
          'hasReadableContent',
          'extractedText',
          'isResume',
          'confidence',
          'documentType',
          'detectedIndicators',
          'reason'
        ]
      }
    }
  });

  if (!response.text) {
    throw new Error('Empty response from Gemini OCR service.');
  }

  const parsed = JSON.parse(response.text.trim());
  return {
    hasReadableContent: Boolean(parsed.hasReadableContent),
    extractedText: cleanExtractedText(String(parsed.extractedText || '')),
    validation: {
      isResume: Boolean(parsed.isResume),
      confidence: Number(parsed.confidence ?? 80),
      documentType: String(parsed.documentType || 'Document'),
      detectedIndicators: Array.isArray(parsed.detectedIndicators)
        ? parsed.detectedIndicators.map(String)
        : [],
      reason: String(parsed.reason || '')
    }
  };
}

/**
 * Uses Gemini (`gemini-4-hydrogen`) to holistically validate whether extracted text
 * represents a genuine resume/CV across diverse formats and career stages.
 */
async function validateResumeTextWithGemini(
  extractedText: string,
  ai: GoogleGenAI
): Promise<ResumeValidationDetails> {
  const truncatedText = extractedText.slice(0, 28000);

  const prompt = `Evaluate whether the following extracted document text is a genuine candidate resume or CV.

EVALUATION RULES:
- Identify resumes holistically using MULTIPLE indicators:
  1. Personal / contact / candidate identity details (name, email, phone, LinkedIn, GitHub, portfolio, location)
  2. Education (school/university, degree, major, graduation year, GPA/CGPA, coursework)
  3. Skills / tools / languages / competencies / technologies
  4. Projects / portfolio / capstone / open source / hackathons
  5. Work experience / internships / volunteering / freelance / leadership roles
  6. Certifications / awards / achievements / career summary or objective
- IMPORTANT:
  * DO NOT reject a document just because it lacks specific keywords like "Resume", "CV", or "Work Experience".
  * DO NOT reject fresher, student, or entry-level resumes that have zero work experience (as long as they contain education, skills, projects, or candidate profile details).
  * Recognize varied formats and layouts (two-column PDF extraction where columns are interleaved, creative portfolios, academic CVs, functional resumes, non-tech resumes, unconventional headings like "Toolbox", "Background", "Selected Works").
- REJECT ("isResume": false) ONLY when the document is genuinely NOT a resume/CV (e.g. an invoice, receipt, textbook chapter, lecture notes, research paper, news article, legal contract, job description, bank statement, source code dump, or random unrelated text).

DOCUMENT TEXT:
"""
${truncatedText}
"""`;

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: {
      systemInstruction:
        'You are a fair, accurate resume classification system. Distinguish genuine resumes (including freshers without work experience and unconventional layouts) from non-resume documents. Return strictly valid JSON.',
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isResume: { type: Type.BOOLEAN },
          confidence: { type: Type.INTEGER },
          documentType: { type: Type.STRING },
          detectedIndicators: { type: Type.ARRAY, items: { type: Type.STRING } },
          reason: { type: Type.STRING }
        },
        required: ['isResume', 'confidence', 'documentType', 'detectedIndicators', 'reason']
      }
    }
  });

  if (!response.text) {
    throw new Error('Empty response from Gemini resume validator.');
  }

  const parsed = JSON.parse(response.text.trim());
  return {
    isResume: Boolean(parsed.isResume),
    confidence: Number(parsed.confidence ?? 80),
    documentType: String(parsed.documentType || 'Document'),
    detectedIndicators: Array.isArray(parsed.detectedIndicators)
      ? parsed.detectedIndicators.map(String)
      : [],
    reason: String(parsed.reason || '')
  };
}

/**
 * End-to-end resume buffer processing:
 * 1. Format & magic-byte validation
 * 2. Reliable PDF/DOCX text extraction (handling encrypted, corrupted, and blank PDFs)
 * 3. Multimodal Gemini OCR fallback for scanned / image-based / vector PDFs
 * 4. Holistic AI + structural resume validation (supporting freshers & all layouts)
 */
export async function extractAndValidateResume(options: {
  buffer: Buffer;
  originalName?: string;
  mimeType?: string;
  ai?: GoogleGenAI | null;
}): Promise<ProcessedResumeResult> {
  const { buffer, originalName = 'resume.pdf', mimeType = '', ai = null } = options;

  // 1. Validate format, size, MIME, and magic bytes
  const fileType = detectAndValidateFileFormat(buffer, originalName, mimeType);

  let extractedText = '';
  let extractionMethod: 'pdf-text' | 'pdf-ocr-gemini' | 'docx-mammoth' =
    fileType === 'pdf' ? 'pdf-text' : 'docx-mammoth';
  let pageCount: number | undefined;
  let preValidatedResult: ResumeValidationDetails | null = null;

  // 2. Extract text cleanly by file type
  if (fileType === 'pdf') {
    let parser: any = null;
    let rawText = '';
    let embeddedImageCount = 0;

    try {
      parser = new PDFParse({
        data: buffer,
        verbosity: VerbosityLevel?.ERRORS ?? 0
      });
      const textResult = await parser.getText();
      pageCount = Number(textResult?.total || 0);

      if (pageCount <= 0) {
        throw new ResumeValidationError(
          'The uploaded PDF has zero pages or appears corrupted. Please upload a valid PDF resume.',
          400,
          'CORRUPTED_PDF'
        );
      }

      rawText = String(textResult?.text || '');

      // Check embedded image metadata cheaply only when text is sparse
      const preliminaryStats = getTextQualityStats(rawText);
      if (
        preliminaryStats.alnumChars < 80 ||
        preliminaryStats.wordCount < 12 ||
        preliminaryStats.isGarbled
      ) {
        try {
          const imgRes = await parser.getImage({ imageBuffer: false, imageDataUrl: false });
          if (Array.isArray(imgRes?.pages)) {
            embeddedImageCount = imgRes.pages.reduce(
              (sum: number, p: any) => sum + (Array.isArray(p?.images) ? p.images.length : 0),
              0
            );
          }
        } catch {
          // Non-fatal; fall back to raw PDF byte sniffing below
        }
      }
    } catch (err: any) {
      if (err instanceof ResumeValidationError) {
        throw err;
      }
      throw classifyPdfParseError(err);
    } finally {
      if (parser && typeof parser.destroy === 'function') {
        await parser.destroy().catch(() => {});
      }
    }

    const stats = getTextQualityStats(rawText);
    const needsOCR =
      stats.alnumChars < 80 || stats.wordCount < 12 || stats.isGarbled;

    if (!needsOCR) {
      extractedText = stats.cleaned;
      extractionMethod = 'pdf-text';
    } else {
      const hasVisualContent = pdfLikelyHasImagesOrDrawings(buffer, embeddedImageCount);

      if (ai) {
        try {
          console.log(
            `PDF text stream sparse (${stats.alnumChars} alnum chars across ${pageCount} page(s)). Running Gemini multimodal OCR...`
          );
          const ocrResult = await ocrAndValidatePdfWithGemini(buffer, ai);
          if (!ocrResult.hasReadableContent || ocrResult.extractedText.length < 25) {
            throw new ResumeValidationError(
              'No readable text was found in the uploaded PDF (the PDF appears to be blank or illegible). Please upload a clear PDF resume.',
              400,
              'BLANK_PDF'
            );
          }
          extractedText = ocrResult.extractedText;
          extractionMethod = 'pdf-ocr-gemini';
          preValidatedResult = ocrResult.validation;
        } catch (ocrErr: any) {
          if (ocrErr instanceof ResumeValidationError) {
            throw ocrErr;
          }
          console.warn('Gemini OCR failed:', ocrErr?.message || ocrErr);
          if (!hasVisualContent && stats.alnumChars < 20) {
            throw new ResumeValidationError(
              'The uploaded PDF appears to be blank or contains no readable text.',
              400,
              'BLANK_PDF'
            );
          }
          if (stats.alnumChars >= 30 && !stats.isGarbled) {
            extractedText = stats.cleaned;
          } else {
            throw new ResumeValidationError(
              'This PDF appears to be scanned or image-based, and OCR processing could not extract readable text right now. Please try a higher-resolution scan or a text-selectable PDF.',
              422,
              'OCR_FAILED'
            );
          }
        }
      } else {
        // AI OCR not configured
        if (!hasVisualContent && stats.alnumChars < 20) {
          throw new ResumeValidationError(
            'The uploaded PDF appears to be blank or contains no readable text. Please upload a valid PDF resume.',
            400,
            'BLANK_PDF'
          );
        }
        if (hasVisualContent && stats.alnumChars < 80) {
          throw new ResumeValidationError(
            'This PDF appears to be a scanned or image-based document with no selectable text, and AI OCR is currently unavailable in this environment. Please upload a text-selectable PDF or configure GEMINI_API_KEY.',
            422,
            'OCR_UNAVAILABLE'
          );
        }
        extractedText = stats.cleaned;
      }
    }
  } else {
    // DOCX extraction via mammoth
    try {
      const parsed = await mammoth.extractRawText({ buffer });
      extractedText = cleanExtractedText(parsed.value || '');
    } catch (docxErr: any) {
      throw new ResumeValidationError(
        'The uploaded DOCX file appears corrupted or unreadable. Please re-save it or export as PDF.',
        400,
        'CORRUPTED_DOCX'
      );
    }

    if (getTextQualityStats(extractedText).alnumChars < 25) {
      throw new ResumeValidationError(
        'The uploaded DOCX file appears to be empty or contains no readable text.',
        400,
        'EMPTY_DOCUMENT'
      );
    }
  }

  // 3. Holistic Resume Validation
  let validation: ResumeValidationDetails | null = preValidatedResult;

  if (!validation) {
    if (ai) {
      try {
        validation = await validateResumeTextWithGemini(extractedText, ai);
      } catch (aiErr: any) {
        console.warn(
          'Gemini resume validation call failed; falling back to multi-indicator structural validation:',
          aiErr?.message || aiErr
        );
        validation = evaluateResumeHeuristics(extractedText);
      }
    } else {
      validation = evaluateResumeHeuristics(extractedText);
    }
  }

  if (!validation.isResume) {
    const cleanReason = (validation.reason || '').trim();
    const message = cleanReason.toLowerCase().startsWith('not a valid resume')
      ? cleanReason
      : `Not a valid resume: ${cleanReason || `The uploaded document appears to be a "${validation.documentType}" rather than a resume or CV.`}`;

    throw new ResumeValidationError(message, 400, 'NOT_A_RESUME');
  }

  return {
    ...validation,
    isValidResume: true,
    extractedText,
    fileType,
    extractionMethod,
    pageCount
  };
}

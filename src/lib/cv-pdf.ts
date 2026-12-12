import {
  CERTIFICATION_ITEMS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  FLAGSHIP_SYSTEMS,
  PROFILE,
} from "@/data/portfolio";

export type CvLanguage = "en" | "fr";

interface TextBlock {
  text: string;
  size: number;
  bold?: boolean;
  color?: [number, number, number];
  spaceAfter?: number;
  indent?: number;
}

const WIN_ANSI_MAP: Record<string, number> = {
  "\u20AC": 0x80,
  "\u201A": 0x82,
  "\u0192": 0x83,
  "\u201E": 0x84,
  "\u2026": 0x85,
  "\u2020": 0x86,
  "\u2021": 0x87,
  "\u02C6": 0x88,
  "\u2030": 0x89,
  "\u0160": 0x8a,
  "\u2039": 0x8b,
  "\u0152": 0x8c,
  "\u017D": 0x8e,
  "\u2018": 0x91,
  "\u2019": 0x92,
  "\u201C": 0x93,
  "\u201D": 0x94,
  "\u2022": 0x95,
  "\u2013": 0x96,
  "\u2014": 0x97,
  "\u02DC": 0x98,
  "\u2122": 0x99,
  "\u0161": 0x9a,
  "\u203A": 0x9b,
  "\u0153": 0x9c,
  "\u017E": 0x9e,
  "\u0178": 0x9f,
};

function encodeWinAnsiPdfLiteral(input: string): string {
  const bytes: string[] = [];
  for (const ch of input) {
    const code = ch.charCodeAt(0);
    let byte: number;
    if (code >= 0x20 && code <= 0x7e) {
      byte = code;
    } else if (code >= 0xa0 && code <= 0xff) {
      byte = code;
    } else if (ch in WIN_ANSI_MAP) {
      byte = WIN_ANSI_MAP[ch];
    } else {
      byte = 0x2d; // '-' fallback for unsupported glyphs
    }

    if (byte === 0x28 || byte === 0x29 || byte === 0x5c) {
      bytes.push("\\" + String.fromCharCode(byte));
    } else if (byte < 0x80) {
      bytes.push(String.fromCharCode(byte));
    } else {
      bytes.push("\\" + byte.toString(8).padStart(3, "0"));
    }
  }
  return `(${bytes.join("")})`;
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }

  if (current) {
    lines.push(current);
  }
  return lines;
}

function buildCvBlocks(lang: CvLanguage): TextBlock[] {
  const isFr = lang === "fr";

  const blocks: TextBlock[] = [
    {
      text: PROFILE.wordmarkUpper,
      size: 20,
      bold: true,
      color: [0.05, 0.05, 0.05],
      spaceAfter: 4,
    },
    {
      text: isFr
        ? "Ingénierie Systèmes IA & MLOps — Recherche Stage PFE 6 mois (Février 2027)"
        : "AI Systems & MLOps Engineering — 6-Month PFE Internship (Starting February 2027)",
      size: 11,
      bold: true,
      color: [0.15, 0.15, 0.15],
      spaceAfter: 4,
    },
    {
      text: `${PROFILE.location}  |  ${PROFILE.email}  |  github.com/${PROFILE.githubHandle}  |  linkedin.com/in/${PROFILE.linkedinHandle}`,
      size: 9,
      color: [0.3, 0.3, 0.3],
      spaceAfter: 14,
    },
    {
      text: isFr ? "EXPÉRIENCE PROFESSIONNELLE" : "EXPERIENCE",
      size: 11,
      bold: true,
      color: [0.05, 0.05, 0.05],
      spaceAfter: 6,
    },
  ];

  const experienceFr: Record<string, { role: string; period: string; highlights: string[] }> = {
    "HPS (Hightech Payment Systems)": {
      role: "Stagiaire Data Science & Ingénierie IA",
      period: "Juin 2026 – Août 2026",
      highlights: [
        "Pipelines ETL temps réel avec Python et Logstash",
        "Modélisation ML comportementale sur séries temporelles (Scikit-learn, PyTorch)",
        "Synthèses analytiques RAG et microservices FastAPI conteneurisés sous Docker",
      ],
    },
    "UNION IT": {
      role: "Stagiaire Infrastructure & Virtualisation",
      period: "Avr 2024 – Juin 2024",
      highlights: [
        "Administration d'infrastructure VMware vSphere, ESXi et Horizon",
        "Création de modèles VM (golden templates) et migrations P2V",
      ],
    },
  };

  for (const exp of EXPERIENCE_ITEMS) {
    const localized = isFr ? experienceFr[exp.company] : null;
    blocks.push({
      text: `${exp.company} — ${localized ? localized.role : exp.role} (${localized ? localized.period : exp.period}, ${exp.location})`,
      size: 10,
      bold: true,
      color: [0.08, 0.08, 0.08],
      spaceAfter: 3,
    });
    const points = localized ? localized.highlights : exp.highlights;
    for (const point of points) {
      blocks.push({
        text: `• ${point}`,
        size: 9.5,
        color: [0.2, 0.2, 0.2],
        indent: 10,
        spaceAfter: 2,
      });
    }
    blocks.push({ text: "", size: 6, spaceAfter: 4 });
  }

  blocks.push({
    text: isFr ? "SYSTÈMES & PROJETS CLÉS" : "SELECTED AI & MLOPS SYSTEMS",
    size: 11,
    bold: true,
    color: [0.05, 0.05, 0.05],
    spaceAfter: 6,
  });

  const projectFr: Record<string, string> = {
    docvision:
      "Pipeline d'ingestion et d'extraction documentaire combinant PyMuPDF, PaddleOCR, orchestration LangGraph/LLM et API FastAPI sous Docker.",
    "oct-classification":
      "Classification d'images médicales OCT avec prétraitement distribué PySpark/SparkML, TensorFlow/Keras EfficientNet-B0, suivi MLflow et déploiement FastAPI/Docker.",
    "seo-intelligence":
      "Plateforme asynchrone de veille sémantique et SEO : FastAPI, Celery, Redis, spaCy, indexation vectorielle FAISS, Llama 3.3 et Next.js 14.",
    "multimodal-podcast":
      "Pipeline génératif multimodal orchestrant PyTorch, Diffusers (RealVisXL), synthèse vocale Edge TTS et animation faciale SadTalker.",
  };

  for (const sys of FLAGSHIP_SYSTEMS) {
    blocks.push({
      text: `${sys.title} [${sys.stack.join(" · ")}]`,
      size: 9.5,
      bold: true,
      color: [0.08, 0.08, 0.08],
      spaceAfter: 2,
    });
    blocks.push({
      text: isFr ? projectFr[sys.id] : sys.summary,
      size: 9,
      color: [0.22, 0.22, 0.22],
      indent: 10,
      spaceAfter: 5,
    });
  }

  blocks.push({
    text: isFr ? "FORMATION" : "EDUCATION",
    size: 11,
    bold: true,
    color: [0.05, 0.05, 0.05],
    spaceAfter: 5,
  });

  for (const edu of EDUCATION_ITEMS) {
    blocks.push({
      text: `${edu.degree} — ${edu.institution}, ${edu.location} (${edu.period})`,
      size: 9.5,
      color: [0.15, 0.15, 0.15],
      spaceAfter: 3,
    });
  }

  blocks.push({ text: "", size: 6, spaceAfter: 4 });
  blocks.push({
    text: isFr ? "CERTIFICATIONS" : "CERTIFICATIONS",
    size: 11,
    bold: true,
    color: [0.05, 0.05, 0.05],
    spaceAfter: 5,
  });

  for (const cert of CERTIFICATION_ITEMS) {
    blocks.push({
      text: `• ${cert.title}`,
      size: 9.5,
      color: [0.15, 0.15, 0.15],
      indent: 10,
      spaceAfter: 3,
    });
  }

  blocks.push({ text: "", size: 6, spaceAfter: 4 });
  blocks.push({
    text: isFr
      ? "STACK PRINCIPAL : PyTorch · TensorFlow/Keras · LangGraph · FastAPI · Docker · Kubernetes · MLflow · PySpark · Oracle Cloud"
      : "CORE STACK: PyTorch · TensorFlow/Keras · LangGraph · FastAPI · Docker · Kubernetes · MLflow · PySpark · Oracle Cloud",
    size: 9,
    bold: true,
    color: [0.15, 0.15, 0.15],
    spaceAfter: 0,
  });

  return blocks;
}

export function generateCvPdfBuffer(lang: CvLanguage): Buffer {
  const blocks = buildCvBlocks(lang);
  const pageWidth = 595.28; // A4 pt
  const pageHeight = 841.89;
  const marginX = 48;
  let cursorY = pageHeight - 52;

  const commands: string[] = [];

  for (const block of blocks) {
    if (!block.text) {
      cursorY -= block.spaceAfter ?? 4;
      continue;
    }

    const indent = block.indent ?? 0;
    const usableWidth = pageWidth - marginX * 2 - indent;
    const approxCharWidth = block.size * 0.48;
    const maxChars = Math.max(24, Math.floor(usableWidth / approxCharWidth));
    const lines = wrapText(block.text, maxChars);
    const fontRef = block.bold ? "/F2" : "/F1";
    const [r, g, b] = block.color ?? [0.1, 0.1, 0.1];
    const lineHeight = block.size * 1.32;

    for (const line of lines) {
      if (cursorY < 48) {
        break;
      }
      commands.push("BT");
      commands.push(`${fontRef} ${block.size.toFixed(1)} Tf`);
      commands.push(`${r.toFixed(2)} ${g.toFixed(2)} ${b.toFixed(2)} rg`);
      commands.push(`1 0 0 1 ${(marginX + indent).toFixed(2)} ${cursorY.toFixed(2)} Tm`);
      commands.push(`${encodeWinAnsiPdfLiteral(line)} Tj`);
      commands.push("ET");
      cursorY -= lineHeight;
    }

    cursorY -= block.spaceAfter ?? 2;
  }

  const streamContent = commands.join("\n");

  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n",
    `6 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "latin1")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "latin1"));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${offsets[i].toString().padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, "latin1");
}

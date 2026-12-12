import { NextRequest, NextResponse } from "next/server";
import { generateCvPdfBuffer, type CvLanguage } from "@/lib/cv-pdf";

export async function GET(request: NextRequest) {
  const langParam = request.nextUrl.searchParams.get("lang");
  const lang: CvLanguage = langParam === "fr" ? "fr" : "en";

  const pdfBuffer = generateCvPdfBuffer(lang);
  const filename =
    lang === "fr"
      ? "Wassim_Moussaif_CV_FR.pdf"
      : "Wassim_Moussaif_CV_EN.pdf";

  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}

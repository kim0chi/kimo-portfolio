import { readFile } from "node:fs/promises"
import path from "node:path"
import { PDFDocument, StandardFonts, rgb } from "pdf-lib"

const FILE_NAME = "Benedict Gio Illustrisimo CV.pdf"
// points: the CV has 0.5 in side margins
const MARGIN = 36
const SIZE = 9.5

// Rebuilt daily, so the month turns over without a deploy. If a rebuild fails, the last good copy stays up.
export const dynamic = "force-static"
export const revalidate = 86400

/** The CV, with the current month in the top right corner of its first page. */
export async function GET() {
  const pdf = await PDFDocument.load(await readFile(path.join(process.cwd(), "assets", "cv.pdf")))
  const month = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "Asia/Manila" }).format(new Date())
  const font = await pdf.embedFont(StandardFonts.TimesRoman)
  const page = pdf.getPage(0)
  page.drawText(month, {
    x: page.getWidth() - MARGIN - font.widthOfTextAtSize(month, SIZE),
    y: page.getHeight() - 24,
    size: SIZE,
    font,
    color: rgb(0.35, 0.35, 0.35),
  })
  return new Response(Buffer.from(await pdf.save()), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${FILE_NAME}"`,
    },
  })
}

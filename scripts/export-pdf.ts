import puppeteer from "puppeteer-core"
import fs from "node:fs/promises"
import path from "node:path"

const outDir = "pdfs"
const urls = ["/course"]

async function exportPdf(
  browser: Awaited<ReturnType<typeof puppeteer.launch>>,
  pathname: string
) {
  const page = await browser.newPage()

  try {
    await page.goto(`http://localhost:3000${pathname}`, {
      waitUntil: "networkidle2",
    })

    await page.pdf({
      path: path.join(
        outDir,
        `${pathname.slice(1).replaceAll("/", "-") || "index"}.pdf`
      ),
      width: 950,

      printBackground: true,
    })

    console.log(`PDF generated successfully for ${pathname}`)
  } finally {
    await page.close()
  }
}

async function main() {
  await fs.mkdir(outDir, { recursive: true })

  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: true,
  })

  try {
    await Promise.all(urls.map((pathname) => exportPdf(browser, pathname)))
  } finally {
    await browser.close()
  }
}

main().catch((error) => {
  console.error("PDF export failed:", error)
  process.exitCode = 1
})

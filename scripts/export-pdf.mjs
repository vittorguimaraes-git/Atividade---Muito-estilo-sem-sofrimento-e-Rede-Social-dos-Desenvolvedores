import puppeteer from 'puppeteer-core'
import { writeFileSync, mkdirSync } from 'fs'
import { execSync } from 'child_process'

const PORT = process.env.PORT || 3000
const BASE = `http://localhost:${PORT}`

const SCREENS = [
  { label: 'Login',         action: null },
  { label: 'Dashboard',     action: 'dashboard' },
  { label: 'Cadastro',      action: 'registration' },
  { label: 'Transacoes',    action: 'transactions' },
  { label: 'Investimentos', action: 'investments' },
  { label: 'Transferencia', action: 'transfer' },
]

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/chromium',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  headless: true,
})

const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })

const tmpDir = '/tmp/nexopay-screens'
mkdirSync(tmpDir, { recursive: true })
const files = []

const login = async () => {
  await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 20000 })
  await new Promise(r => setTimeout(r, 600))
  await page.evaluate(() => {
    const email = document.querySelector('input[type="email"]')
    const pwd   = document.querySelector('input[type="password"]')
    if (email) { email.value = 'marina@nexopay.com'; email.dispatchEvent(new Event('input', { bubbles: true })) }
    if (pwd)   { pwd.value   = 'senha123';           pwd.dispatchEvent(new Event('input', { bubbles: true })) }
  })
  await new Promise(r => setTimeout(r, 200))
  await page.click('button[type="submit"]')
  await new Promise(r => setTimeout(r, 1400))
}

for (const screen of SCREENS) {
  console.log(`Capturando: ${screen.label}`)

  if (!screen.action) {
    // Login screen: go to page before logging in
    await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 20000 })
    await new Promise(r => setTimeout(r, 600))
  } else {
    await login()
    // Click the right nav tab
    const labelMap = {
      dashboard:    'Dashboard',
      registration: 'Cadastro',
      transactions: 'Transações',
      investments:  'Investimentos',
      transfer:     'Transferência',
    }
    await page.evaluate((target) => {
      const btns = Array.from(document.querySelectorAll('button'))
      const btn = btns.find(b => b.textContent?.trim() === target)
      if (btn) btn.click()
    }, labelMap[screen.action])
    await new Promise(r => setTimeout(r, 700))
  }

  const filePath = `${tmpDir}/${screen.label}.pdf`
  await page.pdf({
    path: filePath,
    width: '1440px',
    height: '900px',
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  })
  files.push(filePath)
  console.log(`  → ${filePath}`)
}

await browser.close()

const outPath = '/workspaces/default/code/NexoPay-Telas.pdf'
execSync(`pdfunite ${files.join(' ')} "${outPath}"`)
console.log(`\n✓ PDF exportado: ${outPath}`)

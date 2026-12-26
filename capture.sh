#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export PROJECT_DIR

run_timed() {
  local label="$1"
  shift
  local started ended status=0
  started=$(date +%s%3N)
  "$@" || status=$?
  ended=$(date +%s%3N)
  printf '[timing] %s: %d ms\n' "$label" "$((ended - started))" >&2
  return "$status"
}

if [[ -z "${CAPTURE_URL:-}" || -z "${CAPTURE_DIR:-}" ]]; then
  echo "Set CAPTURE_URL and CAPTURE_DIR." >&2
  exit 1
fi

run_timed "mkdir capture dir" mkdir -p "$CAPTURE_DIR"
CAPTURE_DIR="$(cd "$CAPTURE_DIR" && pwd)"
export CAPTURE_URL CAPTURE_DIR

run_timed "run browser capture" node --input-type=module <<'NODE'
import { createRequire } from 'node:module'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { platform } from 'node:os'

const url = process.env.CAPTURE_URL
const output = resolve(process.env.CAPTURE_DIR)
const runtimeScripts = process.env.RUNTIME_DIR ? join(process.env.RUNTIME_DIR, 'scripts') : ''
const playwrightRuntime = join(process.env.HOME || '/home/runner', '.local/share/omgithub-playwright')

try {
  const parsed = new URL(url)
  if (!/^https?:$/.test(parsed.protocol)) throw new Error('CAPTURE_URL must use http or https')
} catch (error) {
  console.error(`Invalid CAPTURE_URL (${url}): ${error.message}`)
  process.exit(1)
}

const require = createRequire(join(playwrightRuntime, 'package.json'))
let chromium
let config
try {
  ;({ chromium } = require('playwright'))
  config = JSON.parse(readFileSync(join(playwrightRuntime, platform() === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'))
} catch (error) {
  console.error(`Browser runtime setup failed: ${error.message}`)
  process.exit(1)
}
if (platform() === 'linux' && !process.env.DISPLAY) {
  const displayFile = join(playwrightRuntime, 'display')
  if (existsSync(displayFile)) process.env.DISPLAY = ':' + readFileSync(displayFile, 'utf8').trim()
}

try {
  if (runtimeScripts) {
    const wipPath = join(runtimeScripts, 'wip-screenshots.cjs')
    if (existsSync(wipPath)) {
      const wip = require(wipPath)
      if (typeof wip.instrument === 'function') wip.instrument({ chromium })
    }
  }
} catch (error) {
  console.error(`WIP capture instrumentation unavailable: ${error.message}`)
}

const now = () => performance.now()
async function timed(label, fn) {
  const started = now()
  try {
    return await fn()
  } finally {
    console.log(`[timing] ${label}: ${Math.round(now() - started)} ms`)
  }
}
const coded = (error, code) => {
  if (error && typeof error === 'object') error.exitCode = code
  return error
}
const transient = (error) => coded(error, 75)
const isBrowserInfra = (error) => {
  const message = String(error?.message || error || '')
  return /Target (page, context or browser )?(has been )?closed|Browser has been closed|browser has disconnected|Target crashed|ERR_CONNECTION|ERR_NAME_NOT_RESOLVED|ECONNREFUSED|ECONNRESET|ENOTFOUND|ETIMEDOUT/i.test(message)
}
const origin = new URL(url).origin
const profiles = [
  { name: 'desktop', options: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  { name: 'mobile', options: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true } },
]
const failures = []
let browser
let exitCode = 0

try {
  browser = await timed('chromium launch', () =>
    chromium.launch({ ...config.browser.launchOptions, timeout: 30000 }).catch((error) => {
      throw transient(error)
    }),
  )

  for (const profile of profiles) {
    const page = await timed(`${profile.name} newPage`, () =>
      browser.newPage(profile.options).catch((error) => {
        throw transient(error)
      }),
    )
    page.setDefaultTimeout(30000)
    try {
      page.on('pageerror', (error) => {
        console.error(`[pageerror:${profile.name}] ${error.message}`)
        failures.push(`pageerror: ${error.message}`)
      })
      page.on('response', (response) => {
        if (response.status() < 400) return
        let responseOrigin = ''
        try {
          responseOrigin = new URL(response.url()).origin
        } catch {}
        if (responseOrigin === origin) {
          console.error(`[http ${response.status()}:${profile.name}] ${response.url()}`)
          failures.push(`HTTP ${response.status()}: ${response.url()}`)
        }
      })
      page.on('requestfailed', (request) => {
        let requestOrigin = ''
        try {
          requestOrigin = new URL(request.url()).origin
        } catch {}
        const failure = request.failure()?.errorText || 'request failed'
        if (requestOrigin === origin && !/ERR_ABORTED/.test(failure)) {
          console.error(`[requestfailed:${profile.name}] ${request.url()} (${failure})`)
          failures.push(`${failure}: ${request.url()}`)
        }
      })

      const response = await timed(`${profile.name} navigate`, () =>
        page.goto(url, { waitUntil: 'load', timeout: 45000 }).catch((error) => {
          throw transient(error)
        }),
      )
      if (!response?.ok()) {
        const status = response?.status()
        const code = !response || [408, 429, 500, 502, 503, 504].includes(status) ? 75 : 1
        throw coded(new Error(`HTTP ${status ?? 'no response'} loading ${url}`), code)
      }

      try {
        await timed(`${profile.name} wait for rendered app`, async () => {
          await page.locator('body').waitFor({ state: 'visible' })
          await page.waitForFunction(() => !!document.fonts && document.fonts.status === 'loaded', null, { timeout: 30000 })
          await page.waitForFunction(
            () => {
              const loading = document.getElementById('loadingOverlay')
              const loadingDone =
                !loading ||
                loading.classList.contains('hidden') ||
                getComputedStyle(loading).display === 'none' ||
                getComputedStyle(loading).opacity === '0'
              const ready =
                !!window.__lapa?.game ||
                document.body.classList.contains('started') ||
                (!!document.getElementById('startOverlay') && !document.getElementById('startOverlay').classList.contains('hidden'))
              return loadingDone && ready
            },
            null,
            { timeout: 45000 },
          )
        })
      } catch (error) {
        if (isBrowserInfra(error)) throw transient(error)
        const detail = await page
          .locator('.loading-card')
          .innerText()
          .catch(() => '')
        const suffix = failures.length ? ` Errors: ${failures.join('; ')}` : ''
        throw coded(new Error(`App did not finish rendering: ${detail.slice(0, 300) || error.message}${suffix}`), 1)
      }

      const startSelector = process.env.CAPTURE_START_SELECTOR || '#btnStart'
      if (process.env.CAPTURE_AUTO_START !== 'false') {
        const alreadyStarted = await page.evaluate(() => document.body.classList.contains('started'))
        if (!alreadyStarted) {
          try {
            await timed(`${profile.name} start gameplay`, async () => {
              const button = page.locator(startSelector).first()
              await button.waitFor({ state: 'visible', timeout: 15000 })
              await button.click({ timeout: 10000 })
              await page.waitForFunction(
                () => document.body.classList.contains('started') || !document.getElementById('startOverlay') || document.getElementById('startOverlay').classList.contains('hidden'),
                null,
                { timeout: 15000 },
              )
            })
          } catch (error) {
            if (isBrowserInfra(error)) throw transient(error)
            throw coded(new Error(`Start control ${startSelector} unavailable: ${error.message}`), 1)
          }
        }
      }

      await page.waitForTimeout(1200)
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
      const screenshotPath = join(output, `final-${profile.name}.png`)
      await timed(`${profile.name} screenshot`, () =>
        page.screenshot({ path: screenshotPath, timeout: 30000 }).catch((error) => {
          if (error.name === 'TimeoutError' || !browser.isConnected() || isBrowserInfra(error)) throw transient(error)
          throw error
        }),
      )
      if (!existsSync(screenshotPath) || statSync(screenshotPath).size < 1000) {
        throw coded(new Error(`Screenshot was not written correctly: ${screenshotPath}`), 1)
      }
      console.log(`Captured ${screenshotPath}`)
    } finally {
      await timed(`${profile.name} close page`, () =>
        page.close().catch((error) => {
          console.error(error)
        }),
      )
    }
  }

  if (failures.length) {
    throw coded(new Error(`Rendered page reported failures: ${failures.join('; ')}`), 1)
  }
} catch (error) {
  console.error(error)
  exitCode = error.exitCode || 1
} finally {
  if (browser) {
    await timed('browser close', () =>
      browser.close().catch((error) => {
        console.error(error)
        if (!exitCode) exitCode = 75
      }),
    )
  }
}
process.exit(exitCode)
NODE

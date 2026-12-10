/**
 * KOD Technical Services — Final QA visual capture & DOM audit via Chrome DevTools Protocol (CDP).
 */
import fs from "fs";
import path from "path";
import { spawn } from "child_process";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const USER_DATA_DIR = path.resolve("test-screenshots/final-qa/chrome-profile");
const PORT = 9229;
const BASE = "http://localhost:3099";
const OUT_DIR = path.resolve("test-screenshots/final-qa");

const VIEWPORTS = [
  { name: "desktop-1440", width: 1440, height: 900, mobile: false },
  { name: "desktop-1920", width: 1920, height: 1080, mobile: false },
  { name: "mobile-375", width: 375, height: 812, mobile: true },
  { name: "mobile-390", width: 390, height: 844, mobile: true },
];

const PAGES = ["/", "/about", "/services", "/projects", "/contact"];

fs.mkdirSync(OUT_DIR, { recursive: true });

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = [];
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method) {
        for (const fn of this.listeners) fn(msg);
      }
    });
  }

  onEvent(fn) {
    this.listeners.push(fn);
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`CDP timeout: ${method}`));
        }
      }, 20000);
    });
  }

  async evaluate(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`Eval error: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result?.value;
  }

  close() {
    this.ws.close();
  }
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server not reachable at ${url}`);
}

async function getPageWsUrl() {
  const start = Date.now();
  while (Date.now() - start < 20000) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const targets = await res.json();
      const page = targets.find((t) => t.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("Chrome CDP endpoint not ready");
}

async function main() {
  await waitForServer(BASE);
  console.log("Production server is reachable at", BASE);

  const chromeProc = spawn(
    CHROME,
    [
      "--headless=new",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${USER_DATA_DIR}`,
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      "--disable-features=TranslateUI",
      "--window-size=1440,900",
      "about:blank",
    ],
    { detached: false, stdio: "ignore" }
  );

  try {
    const wsUrl = await getPageWsUrl();
    const cdp = new CDPClient(wsUrl);
    await cdp.connect();

    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Network.enable");

    const consoleErrors = [];
    const jsExceptions = [];
    const failedRequests = [];
    let currentContext = "init";

    cdp.onEvent((msg) => {
      if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
        const text = (msg.params.args || []).map((a) => a.value ?? a.description ?? "").join(" ");
        consoleErrors.push({ context: currentContext, text });
      } else if (msg.method === "Runtime.exceptionThrown") {
        jsExceptions.push({
          context: currentContext,
          text: msg.params.exceptionDetails?.text,
          description: msg.params.exceptionDetails?.exception?.description,
        });
      } else if (msg.method === "Network.loadingFailed") {
        failedRequests.push({
          context: currentContext,
          url: msg.params.request?.url || msg.params.documentURL,
          type: msg.params.type,
          errorText: msg.params.errorText,
        });
      } else if (msg.method === "Network.responseReceived" && msg.params.response?.status >= 400) {
        failedRequests.push({
          context: currentContext,
          url: msg.params.response.url,
          status: msg.params.response.status,
          type: msg.params.type,
        });
      }
    });

    const results = [];

    for (const pagePath of PAGES) {
      const safePage = pagePath === "/" ? "home" : pagePath.replace(/\//g, "");
      for (const vp of VIEWPORTS) {
        currentContext = `${pagePath} @ ${vp.name}`;
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: 1,
          mobile: vp.mobile,
        });

        await cdp.send("Page.navigate", { url: BASE + pagePath });
        await cdp.evaluate(`
          new Promise((resolve) => {
            const done = () => document.fonts.ready.then(() => setTimeout(resolve, 400));
            if (document.readyState === 'complete') done();
            else window.addEventListener('load', done, { once: true });
          })
        `);

        // Scroll through the page so IntersectionObserver reveals & lazy images load
        await cdp.evaluate(`
          (async () => {
            const step = Math.max(400, Math.floor(window.innerHeight * 0.7));
            const max = document.documentElement.scrollHeight;
            for (let y = 0; y <= max; y += step) {
              window.scrollTo(0, y);
              await new Promise((r) => setTimeout(r, 180));
            }
            window.scrollTo(0, max);
            await new Promise((r) => setTimeout(r, 350));
            window.scrollTo(0, 0);
            await new Promise((r) => setTimeout(r, 500));
          })()
        `);

        const audit = await cdp.evaluate(`
          (() => {
            const docEl = document.documentElement;
            const body = document.body;
            const h1 = document.querySelector('h1');
            const h2 = document.querySelector('h2');
            const header = document.querySelector('header');
            const footer = document.querySelector('footer');
            const imgs = Array.from(document.querySelectorAll('img'));
            const brokenImgs = imgs
              .filter((img) => !img.complete || img.naturalWidth === 0)
              .map((img) => ({ src: img.getAttribute('src'), alt: img.getAttribute('alt') }));
            const missingAltImgs = imgs
              .filter((img) => img.getAttribute('alt') === null)
              .map((img) => img.getAttribute('src'));
            const links = Array.from(document.querySelectorAll('a'));
            const emptyLinks = links
              .filter((a) => !a.getAttribute('href') || a.getAttribute('href') === '#')
              .map((a) => a.textContent?.trim());
            const buttons = Array.from(document.querySelectorAll('button'));
            const unlabeledButtons = buttons
              .filter((b) => !b.textContent?.trim() && !b.getAttribute('aria-label'))
              .map((b) => b.outerHTML.slice(0, 80));

            return {
              title: document.title,
              innerWidth: window.innerWidth,
              scrollWidth: docEl.scrollWidth,
              scrollHeight: docEl.scrollHeight,
              horizontalOverflow: docEl.scrollWidth > window.innerWidth,
              fonts: {
                body: getComputedStyle(body).fontFamily,
                bodySize: getComputedStyle(body).fontSize,
                h1: h1 ? getComputedStyle(h1).fontFamily : null,
                h1Size: h1 ? getComputedStyle(h1).fontSize : null,
                h2: h2 ? getComputedStyle(h2).fontFamily : null,
              },
              header: header ? { height: header.getBoundingClientRect().height } : null,
              footer: footer
                ? {
                    height: footer.getBoundingClientRect().height,
                    bg: getComputedStyle(footer).backgroundColor,
                    color: getComputedStyle(footer).color,
                  }
                : null,
              imgCount: imgs.length,
              brokenImgs,
              missingAltImgs,
              linkCount: links.length,
              emptyLinks,
              buttonCount: buttons.length,
              unlabeledButtons,
              h1Count: document.querySelectorAll('h1').length,
            };
          })()
        `);

        const fileName = `${safePage}-${vp.name}.png`;
        const shot = await cdp.send("Page.captureScreenshot", {
          format: "png",
          captureBeyondViewport: true,
        });
        fs.writeFileSync(path.join(OUT_DIR, fileName), Buffer.from(shot.data, "base64"));

        results.push({ page: pagePath, viewport: vp.name, screenshot: fileName, audit });
        console.log(
          `Captured ${fileName} | overflow=${audit.horizontalOverflow} (${audit.scrollWidth}/${audit.innerWidth}) | imgs=${audit.imgCount} broken=${audit.brokenImgs.length} | h1Font=${audit.fonts.h1}`
        );
      }
    }

    // Interactive check 1: Mobile menu toggle at 375px on /
    currentContext = "interactive:mobile-menu";
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 375,
      height: 812,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await cdp.send("Page.navigate", { url: BASE + "/" });
    await cdp.evaluate(`new Promise((r) => setTimeout(r, 800))`);
    const mobileMenuResult = await cdp.evaluate(`
      (async () => {
        const btn = document.querySelector('header button[aria-label*="menu" i], header button[aria-expanded], header button');
        if (!btn) return { found: false };
        const beforeExpanded = btn.getAttribute('aria-expanded');
        btn.click();
        await new Promise((r) => setTimeout(r, 150));
        const afterExpanded = btn.getAttribute('aria-expanded');
        return { found: true, ariaLabel: btn.getAttribute('aria-label'), beforeExpanded, afterExpanded };
      })()
    `);
    await cdp.evaluate(`new Promise((r) => setTimeout(r, 300))`);
    const mobileMenuShot = await cdp.send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
    });
    fs.writeFileSync(
      path.join(OUT_DIR, "mobile-375-menu-open.png"),
      Buffer.from(mobileMenuShot.data, "base64")
    );

    // Interactive check 2: Contact form structure at 1440px
    currentContext = "interactive:contact-form";
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send("Page.navigate", { url: BASE + "/contact" });
    await cdp.evaluate(`new Promise((r) => setTimeout(r, 800))`);
    const contactFormAudit = await cdp.evaluate(`
      (() => {
        const form = document.querySelector('form');
        if (!form) return { found: false };
        const inputs = Array.from(form.querySelectorAll('input, select, textarea')).map((el) => ({
          tag: el.tagName.toLowerCase(),
          type: el.getAttribute('type'),
          name: el.getAttribute('name'),
          id: el.id,
          required: el.hasAttribute('required'),
          hasLabel: Boolean(el.id && form.querySelector('label[for="' + el.id + '"]')),
        }));
        const submitBtn = form.querySelector('button[type="submit"]');
        return {
          found: true,
          action: form.getAttribute('action'),
          method: form.getAttribute('method'),
          inputs,
          submitText: submitBtn?.textContent?.trim() || null,
        };
      })()
    `);

    cdp.close();

    const report = {
      generatedAt: new Date().toISOString(),
      base: BASE,
      consoleErrors,
      jsExceptions,
      failedRequests,
      mobileMenuResult,
      contactFormAudit,
      results,
    };
    fs.writeFileSync(path.join(OUT_DIR, "capture-report.json"), JSON.stringify(report, null, 2));
    console.log("Saved capture-report.json");
    console.log("Console errors:", consoleErrors.length);
    console.log("JS exceptions:", jsExceptions.length);
    console.log("Failed requests:", failedRequests.length);
  } finally {
    try { chromeProc.kill(); } catch {}
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

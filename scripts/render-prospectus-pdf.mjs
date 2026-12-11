import { createServer } from "node:http";
import { readFile, stat, mkdir, rename, rm } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { BASE_PATH, SITE_ORIGIN } from "../site.config.mjs";
const root = resolve("dist");
const output = resolve(root, "prospectus", "institutional-prospectus.pdf");
const temporary = output + ".tmp.pdf";
const browser = [process.env.CHROME_PATH, "google-chrome", "google-chrome-stable", "chromium", "chromium-browser"].filter(Boolean).find(x => spawnSync(x, ["--version"], {stdio:"ignore"}).status === 0);
if (!browser) {
  if (process.env.GITHUB_ACTIONS === "true") throw new Error("Chromium is required for the public PDF in CI.");
  console.warn("No Chromium found; install it and run npm run prospectus:pdf to generate the download.");
  process.exit(0);
}
const mime = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".woff2":"font/woff2",".woff":"font/woff",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".webp":"image/webp",".pdf":"application/pdf"};
const server = createServer(async (req,res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (BASE_PATH !== "/") {
      if (!path.startsWith(BASE_PATH)) {res.writeHead(404).end();return;}
      path = "/" + path.slice(BASE_PATH.length);
    }
    let file = resolve(root, "." + path);
    if (file !== root && !file.startsWith(root + sep)) {res.writeHead(403).end();return;}
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    let body = await readFile(file);
    if (file === resolve(root, "prospectus/index.html")) {
      // Printed outbound links must refer to the public site, not the local rendering server.
      let html = body.toString("utf8").replace(/href="(\/(?!\/)[^"]*)"/g, (_, href) => 'href="' + SITE_ORIGIN + href + '"');
      // Restore local CSS, font preloads and icons for rendering.
      html = html.replace(/(<link\b[^>]*\bhref=")(https?:\/\/[^/]+)(\/[^"]*)"/g, (all, before, origin, suffix) => all.includes('rel="canonical"') || all.includes('rel="me"') ? all : origin === SITE_ORIGIN ? before + suffix + '"' : all);
      body = Buffer.from(html);
    }
    res.writeHead(200, {"Content-Type":mime[extname(file)] || "application/octet-stream"}).end(body);
  } catch {res.writeHead(404).end();}
});
await mkdir(resolve(root, "prospectus"), {recursive:true});
await rm(temporary,{force:true});
await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok)});
try {
  const url = "http://127.0.0.1:" + server.address().port + BASE_PATH + "prospectus/";
  await new Promise((ok,fail)=>{
    const child=spawn(browser,["--headless","--no-sandbox","--disable-dev-shm-usage","--no-first-run","--disable-extensions","--no-pdf-header-footer","--print-to-pdf-no-header","--virtual-time-budget=7000","--print-to-pdf="+temporary,url],{stdio:"inherit"});
    const timer=setTimeout(()=>{child.kill("SIGKILL");fail(new Error("PDF generation timed out"));},60000);
    child.once("error",err=>{clearTimeout(timer);fail(err)});
    child.once("exit",code=>{clearTimeout(timer);code===0?ok():fail(new Error("Chrome exited "+code))});
  });
  const pdf=await readFile(temporary);
  if(pdf.length<20000 || pdf.subarray(0,5).toString()!=="%PDF-") throw new Error("PDF output is missing or invalid");
  const extracted=spawnSync("pdftotext",[temporary,"-"],{encoding:"utf8"});
  if(extracted.status===0 && (!extracted.stdout.includes("The Architecture of an Undertaking") || !extracted.stdout.includes("The development of institutional capacity"))) throw new Error("Public prospectus PDF failed text validation");
  await rename(temporary,output);
  console.log("Generated public institutional prospectus PDF: "+pdf.length+" bytes");
} finally {server.close();await rm(temporary,{force:true});}

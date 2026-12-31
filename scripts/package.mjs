// Builds the site, makes the resized images it asks for, and zips the result for public_html.
import { execFileSync, execSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, renameSync, rmSync, existsSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");
const live = process.argv.includes("live");
const zip = resolve(root, "../deploy/simex-public_html.zip");

execSync("npm run build", { cwd: root, stdio: "inherit", env: { ...process.env, SITE_LIVE: live ? "1" : "" } });

// On Windows, Next.js writes "__next.a/b.txt" where the browser asks for "__next.a.b.txt".
const flatten = (dir) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (!entry.name.startsWith("__next.")) {
      flatten(path);
      continue;
    }
    for (const file of readdirSync(path, { recursive: true, withFileTypes: true })) {
      if (!file.isFile()) continue;
      const nested = join(file.parentPath, file.name);
      renameSync(nested, join(dir, relative(dir, nested).split(sep).join(".")));
    }
    rmSync(path, { recursive: true });
  }
};
flatten(out);

const wanted = new Set();
for (const file of readdirSync(out, { recursive: true })) {
  if (!/\.(html|txt)$/.test(file)) continue;
  for (const [url] of readFileSync(join(out, file), "utf8").matchAll(/\/_img\/[\w/-]+-\d+\.webp/g)) wanted.add(url);
}
await Promise.all(
  [...wanted].map(async (url) => {
    const [, name, width] = url.match(/^\/_img(\/.+)-(\d+)\.webp$/);
    const source = ["webp", "png", "jpg"].map((ext) => join(root, "public", `${name}.${ext}`)).find(existsSync);
    if (!source) throw new Error(`No picture found for ${url}`);
    mkdirSync(dirname(join(out, url)), { recursive: true });
    await sharp(source).resize({ width: Number(width), withoutEnlargement: true }).webp({ quality: 76 }).toFile(join(out, url));
  }),
);

console.log(`\n${wanted.size} pictures resized. Search engines: ${live ? "allowed" : "blocked"}`);
// deploy.sh copies the out folder itself.
if (process.argv.includes("--no-zip")) process.exit();

mkdirSync(dirname(zip), { recursive: true });
rmSync(zip, { force: true });
const entries = readdirSync(out);
if (process.platform === "win32") execFileSync("C:\\Windows\\System32\\tar.exe", ["-a", "-c", "-f", zip, ...entries], { cwd: out });
else execFileSync("zip", ["-qr", zip, ...entries], { cwd: out });
console.log(`Ready: ${zip}`);

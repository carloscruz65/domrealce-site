import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import express from "express";
import { serveStatic } from "../server/vite";
import { frontendRoutes } from "../shared/frontend-routes";
import { homeHero } from "../shared/home-hero";
import { pageSEOData, SITE_CANONICAL_ORIGIN, isNonIndexableRoute } from "../shared/page-seo";

async function verify() {
  const root = process.cwd();
  const template = fs.readFileSync(path.join(root, "client/index.html"), "utf8");
  const sitemap = fs.readFileSync(path.join(root, "client/public/sitemap.xml"), "utf8");
  const serverRoutes = fs.readFileSync(path.join(root, "server/routes.ts"), "utf8");
  assert.ok(serverRoutes.includes('{ url: "/loja/papel-parede"'));
  assert.ok(!serverRoutes.includes('{ url: "/loja-papel-parede"'));
  assert.ok(serverRoutes.includes('User-agent: OAI-SearchBot'));
  for (const match of sitemap.matchAll(/<loc>https:\/\/www\.domrealce\.com([^<]*)<\/loc>/g)) {
    assert.ok(frontendRoutes.includes(match[1] as typeof frontendRoutes[number]), match[1]);
    assert.ok(!isNonIndexableRoute(match[1]), match[1]);
  }
  const router = fs.readFileSync(path.join(root, "client/src/App.tsx"), "utf8");
  const clientRoutes = [...router.matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual([...frontendRoutes], clientRoutes, "Sincronizar as rotas do servidor com App.tsx");

  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "domrealce-http-"));
  fs.mkdirSync(path.join(fixture, "dist/public/assets"), { recursive: true });
  fs.writeFileSync(path.join(fixture, "dist/public/index.html"), template);
  fs.writeFileSync(path.join(fixture, "dist/public/assets/check.js"), "/* asset */");
  process.chdir(fixture);
  const app = express();
  serveStatic(app);
  const server = app.listen(0, "127.0.0.1");
  await new Promise<void>((resolve) => server.once("listening", resolve));
  const address = server.address() as { port: number };
  const base = `http://127.0.0.1:${address.port}`;
  try {
    for (const route of frontendRoutes) {
      const url = route.replace(/:[^/]+/g, "exemplo");
      const response = await fetch(`${base}${url}?utm_source=teste`);
      assert.equal(response.status, 200, url);
      assert.equal(response.headers.get("x-robots-tag"), null, url);
      const html = await response.text();
      assert.equal((html.match(/<link rel="canonical"/g) || []).length, 1, url);
      assert.ok(html.includes('rel="canonical" href="' + SITE_CANONICAL_ORIGIN + url + '"'), url);
      assert.ok(html.includes('property="og:url" content="' + SITE_CANONICAL_ORIGIN + url + '"'), url);
      assert.ok(html.includes('name="twitter:url" content="' + SITE_CANONICAL_ORIGIN + url + '"'), url);
      if (isNonIndexableRoute(url)) assert.ok(html.includes('name="robots" content="noindex, nofollow"'), url);
      if (pageSEOData[url]?.title) {
        assert.ok(html.includes('<title>' + pageSEOData[url].title + '</title>'), url);
        assert.equal((html.match(/<h1\b/g) || []).length, 1, url);
      }
    }
    const home = await (await fetch(`${base}/`)).text();
    assert.equal((home.match(/<h1\b/g) || []).length, 1);
    assert.ok(home.includes(homeHero.title));
    assert.ok(home.includes(homeHero.description));
    assert.ok(home.includes('href="/contactos#formulario"'));
    for (const url of ["/servico-autocolantes", "/servico-impressao-digital", "/servico-papel-parede", "/loja/papel-parede", "/portfolio", "/noticias"]) {
      assert.ok(home.includes('href="' + url + '"'), url);
    }
    const schema = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]);
    assert.equal(schema.address.postalCode, "4580-402");
    assert.equal(schema.address.addressLocality, "Gondalães, Paredes");
    assert.equal(schema.geo, undefined, "Coordenadas erradas de Lisboa removidas");
    assert.ok(schema.sameAs.includes("https://pt.linkedin.com/company/domrealce"));
    const slashResponse = await fetch(`${base}/servico-autocolantes/?utm_source=teste`);
    assert.ok((await slashResponse.text()).includes('rel="canonical" href="' + SITE_CANONICAL_ORIGIN + '/servico-autocolantes"'));
    const raw = await fetch(`${base}/servico-papel-parede`);
    const bot = await fetch(`${base}/servico-papel-parede`, {headers: {"User-Agent": "OAI-SearchBot"}});
    assert.equal(await raw.text(), await bot.text(), "Mesma resposta inicial a utilizadores e crawlers");
    for (const url of ["/nao-existe", "/nao-existe/", "/servicos/nao-existe", "/assets/ausente.js", "/favicon-inexistente.ico"]) {
      const response = await fetch(`${base}${url}?teste=1`);
      assert.equal(response.status, 404, url);
      assert.equal(response.headers.get("x-robots-tag"), "noindex");
      const html = await response.text();
      assert.ok(html.includes("Página não encontrada"));
      assert.ok(html.includes('content="noindex, follow"'));
      assert.ok(!html.includes('rel="canonical"'));
    }
    const head = await fetch(`${base}/nao-existe`, { method: "HEAD" });
    assert.equal(head.status, 404);
    assert.equal(await head.text(), "");
    const api = await fetch(`${base}/api/nao-existe`);
    assert.equal(api.status, 404);
    assert.equal((await api.json()).error, "API route not found");
    const asset = await fetch(`${base}/assets/check.js`);
    assert.equal(asset.status, 200);
    assert.equal(await asset.text(), "/* asset */");
    const post = await fetch(`${base}/servicos`, { method: "POST" });
    assert.equal(post.status, 405);
    assert.equal(post.headers.get("allow"), "GET, HEAD");
    console.log(`OK: ${frontendRoutes.length} rotas, H1 inicial, 404/HEAD, API, recursos e métodos HTTP.`);
  } finally {
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    process.chdir(root);
    fs.rmSync(fixture, { recursive: true, force: true });
  }
}

verify().catch((error) => { console.error(error); process.exitCode = 1; });

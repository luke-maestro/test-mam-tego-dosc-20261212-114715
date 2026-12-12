import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { strona, TRENINGI } from "../src/index.js";

test("strona pokazuje każdy trening", () => {
  const html = strona(TRENINGI);
  assert.match(html, /2026-12-08 · bieg · 32 min/);
  assert.match(html, /2026-12-10 · rower · 55 min/);
});

test("suma minut pod listą wynika z przekazanej listy", () => {
  assert.match(strona(TRENINGI), /Razem: 87 min/);
  assert.match(strona([{ data: "2026-12-11", rodzaj: "joga", minuty: 20 }, { data: "2026-12-12", rodzaj: "bieg", minuty: 15 }]), /Razem: 35 min/);
  assert.match(strona([]), /Razem: 0 min/);
});

test("punkt zdrowia odpowiada ok", async () => {
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/zdrowie"));
  assert.equal(odpowiedz.status, 200);
  assert.equal(await odpowiedz.text(), "ok");
});

test("strona odpowiada 200 z listą i sumą także tam, gdzie nie ma czasu procesora", async () => {
  const proces = globalThis.process;
  const cpuUsage = proces.cpuUsage;
  try {
    proces.cpuUsage = undefined;
    const bez = await worker.fetch(new Request("https://przyklad.invalid/"));
    assert.equal(bez.status, 200);
    assert.equal(bez.headers.get("x-czas-procesora"), null);
    assert.match(await bez.text(), /Razem: 87 min/);
    proces.cpuUsage = () => { throw new ReferenceError("process is not defined"); };
    assert.equal((await worker.fetch(new Request("https://przyklad.invalid/"))).status, 200);
  } finally {
    proces.cpuUsage = cpuUsage;
  }
  const z = await worker.fetch(new Request("https://przyklad.invalid/"));
  assert.match(z.headers.get("x-czas-procesora"), /^\d+$/);
});

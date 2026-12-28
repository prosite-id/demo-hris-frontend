import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const doc = readFileSync("docs/kebutuhan-hris.md", "utf8");
const proto = readFileSync("prototipe/index.html", "utf8");

// Layar diambil dari prototipe (atribut data-nav), bukan disalin manual.
const layar = {
  dashboard: "Ringkasan HRIS",
  employees: "Direktori Karyawan",
  attendance: "Absensi",
  leaves: "Cuti",
  payroll: "Payroll",
};

test("setiap layar di navigasi prototipe tercakup di materi kebutuhan", () => {
  const navs = [...proto.matchAll(/data-nav="(\w+)"/g)].map((m) => m[1]);
  assert.deepEqual([...navs].sort(), Object.keys(layar).sort());
  for (const nav of navs) {
    assert.ok(doc.includes(layar[nav]), `layar ${nav} belum ada di docs/kebutuhan-hris.md`);
  }
});

test("opsi departemen, status, dan jenis cuti prototipe ada di materi", () => {
  const dept = proto.match(/const DEPARTMENTS = \[(.*?)\]/)[1].match(/'([^']+)'/g).map((s) => s.slice(1, -1));
  for (const d of dept) assert.ok(doc.includes(d), `departemen ${d} belum ada`);
  for (const s of ["Aktif", "Cuti", "Probation", "Cuti Tahunan", "Izin Sakit", "Izin Khusus"]) {
    assert.ok(doc.includes(s), `${s} belum ada`);
  }
});

test("status konfirmasi klien dinyatakan apa adanya", () => {
  assert.match(doc, /BELUM DIKONFIRMASI/);
});

// Importa el export de LinkedIn (Configuración → Privacidad de datos → Obtener una copia de tus datos)
// y escribe src/data/linkedin.json, que src/data/experiencia.js combina con portfolio.js.
// Uso: npm run linkedin -- <carpeta descomprimida del export>
// Lee Positions.csv, Education.csv y Certifications.csv; el que falte se toma como vacío.
import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// CSV según RFC 4180: comillas dobles, "" como comilla escapada, comas y saltos de línea dentro de comillas.
const parseCsv = (text) => {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') (field += '"'), i++;
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") row.push(field), (field = "");
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field), rows.push(row), (row = []), (field = "");
    } else field += c;
  }
  if (field || row.length) row.push(field), rows.push(row);
  return rows.filter((r) => r.some((f) => f.trim()));
};

// Filas → objetos. Algunos exports traen notas antes de la cabecera: se busca la fila que tenga la columna clave.
const leer = (dir, archivo, columnaClave) => {
  const ruta = join(dir, archivo);
  if (!existsSync(ruta)) return console.warn(`import-linkedin: no está ${archivo}, lo dejo vacío.`), [];
  const rows = parseCsv(readFileSync(ruta, "utf8").replace(/^\uFEFF/, ""));
  const h = rows.findIndex((r) => r.includes(columnaClave));
  if (h === -1) throw new Error(`${archivo} no tiene la columna "${columnaClave}": ¿cambió el formato de LinkedIn?`);
  return rows.slice(h + 1).map((r) => Object.fromEntries(rows[h].map((k, i) => [k.trim(), (r[i] ?? "").trim()])));
};

const MESES = { jan: 1, ene: 1, feb: 2, mar: 3, apr: 4, abr: 4, may: 5, jun: 6, jul: 7, aug: 8, ago: 8, sep: 9, oct: 10, nov: 11, dec: 12, dic: 12 };

// "Mar 2023" | "2023" | "mar. 2023" → "2023-03"; vacío → null (en curso).
const fecha = (s) => {
  const anio = s?.match(/\d{4}/)?.[0];
  if (!anio) return null;
  const mes = MESES[s.toLowerCase().match(/[a-z]{3}/)?.[0]] ?? 1;
  return `${anio}-${String(mes).padStart(2, "0")}`;
};

const importar = (dir) => ({
  posiciones: leer(dir, "Positions.csv", "Company Name").map((r) => ({
    company: r["Company Name"],
    role: r.Title,
    description: r.Description,
    inicio: fecha(r["Started On"]),
    fin: fecha(r["Finished On"]),
  })),
  educacion: leer(dir, "Education.csv", "School Name").map((r) => ({
    company: r["School Name"],
    role: r["Degree Name"],
    description: r.Notes,
    inicio: fecha(r["Start Date"]),
    fin: fecha(r["End Date"]),
  })),
  certificaciones: leer(dir, "Certifications.csv", "Authority").map((r) => ({
    nombre: r.Name,
    emisor: r.Authority,
    fecha: fecha(r["Started On"]),
    url: r.Url || undefined, // "Mostrar credencial" de LinkedIn
    codigo: r["License Number"] || undefined, // ID de credencial, para validarla en la web del emisor
  })),
});

const selfCheck = () => {
  assert.deepEqual(parseCsv('a,b\r\n"x, y","línea\n2 ""ok"""\n'), [["a", "b"], ["x, y", 'línea\n2 "ok"']]);
  assert.equal(fecha("Mar 2023"), "2023-03");
  assert.equal(fecha("dic. 2024"), "2024-12");
  assert.equal(fecha("2022"), "2022-01");
  assert.equal(fecha(""), null);
  console.log("import-linkedin: self-check ok");
};

const dir = process.argv[2];
if (dir === "--self-check") selfCheck();
else if (!dir) {
  console.error("Uso: npm run linkedin -- <carpeta del export de LinkedIn>");
  process.exit(1);
} else {
  const datos = importar(dir);
  writeFileSync(new URL("../src/data/linkedin.json", import.meta.url), JSON.stringify(datos, null, 2) + "\n");
  const n = (k) => datos[k].length;
  console.log(`import-linkedin: ${n("posiciones")} posiciones, ${n("educacion")} estudios, ${n("certificaciones")} certificaciones.`);
}

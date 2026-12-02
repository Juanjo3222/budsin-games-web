// Importa los contadores de Firestore una sola vez: bun import-popularity.ts <archivo.json>
// El archivo es [{"href":"...","name":"...","hits":123}, ...] (lo genera export-from-firestore.py o la consola).
import path from "node:path";
import { PopularityDb } from "./lib/popularity";
const file = process.argv[2];
if (!file) { console.error("uso: bun import-popularity.ts <archivo.json>"); process.exit(1); }
const db = new PopularityDb(path.join(process.env.DATA_DIR || path.join(process.cwd(), "data"), "data.sqlite"));
const rows = JSON.parse(await Bun.file(file).text());
console.log("importados:", db.importCounts(rows), "de", rows.length);
db.close();

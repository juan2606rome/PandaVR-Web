// Genera el par Ed25519 del pase. Uso: node scripts/generar-claves-pase.mjs
import { generateKeyPairSync } from "node:crypto";

const { privateKey, publicKey } = generateKeyPairSync("ed25519");
const pem = privateKey.export({ type: "pkcs8", format: "pem" });
// Los 32 bytes finales del DER SPKI son la clave pública cruda.
const cruda = publicKey.export({ type: "spki", format: "der" }).subarray(-32).toString("base64url");

console.log("PANDAVR_PASE_CLAVE_PRIVADA (variable de Netlify; pega el PEM completo):\n");
console.log(pem);
console.log('Clave pública para pandavr/licencia.py -> CLAVES_PUBLICAS = {"pv1": "' + cruda + '"}');

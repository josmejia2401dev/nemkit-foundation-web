const { existsSync } = require("node:fs");
const { execSync } = require("node:child_process");

/**
 * En instalaciones desde git no queremos recompilar si el artefacto ya viene
 * versionado en `dist/`. Solo se construye cuando falta.
 */
if (!existsSync("dist/fesm2022/nemkit-foundation-web.mjs")) {
  execSync("npm run build", { stdio: "inherit" });
}

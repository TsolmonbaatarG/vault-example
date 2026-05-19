// lib/vault.ts
// Vault CSI Driver-ээр mount хийгдсэн secret-уудыг уншдаг utility
// Secret-ууд /mnt/secrets/<KEY_NAME> замд файл болон mount хийгддэг

import fs from "fs";
import path from "path";

const SECRETS_DIR = process.env.VAULT_SECRETS_DIR ?? "/mnt/secrets";

/**
 * Vault CSI Driver-ээр mount хийгдсэн secret уншина.
 *
 * @param key   - Secret-ийн нэр (SecretProviderClass-д objectName-тэй тохирох)
 * @param fallback - Local dev орчинд process.env-ээс уншина (заавал биш)
 * @returns Secret утга (string)
 *
 * @example
 *   const host = vaultSecret("PGDB_HOST");
 *   const apiUrl = vaultSecret("API_URL", process.env.API_URL);
 */
export function vaultSecret(key: string, fallback?: string): string {
  // Production: CSI driver mount хийсэн файлаас уншина
  const filePath = path.join(SECRETS_DIR, key);

  try {
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, "utf8").trim();
    }
  } catch (err) {
    console.warn(`[vault] ${key} файл уншихад алдаа гарлаа:`, err);
  }

  // Local dev: environment variable-аас уншина
  if (fallback !== undefined) return fallback;
  if (process.env[key]) return process.env[key]!;

  throw new Error(
    `[vault] Secret "${key}" олдсонгүй.\n` +
      `  - Production: ${filePath} байгаа эсэхийг шалгана уу\n` +
      `  - Local dev: .env.local дотор ${key} тохируулна уу`
  );
}

/**
 * Олон secret нэгэн зэрэг уншина.
 *
 * @example
 *   const { PGDB_HOST, PGDB_PORT } = vaultSecrets(["PGDB_HOST", "PGDB_PORT"]);
 */
export function vaultSecrets<T extends string>(
  keys: T[]
): Record<T, string> {
  return Object.fromEntries(
    keys.map((key) => [key, vaultSecret(key)])
  ) as Record<T, string>;
}

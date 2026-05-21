// lib/vault.ts
// Vault CSI Driver-ээр mount хийгдсэн secret-уудыг уншдаг utility
// Secret-ууд /mnt/secrets/<KEY_NAME> замд файл болон mount хийгддэг

import fs from "fs";
import path from "path";

const SECRETS_DIR = process.env.VAULT_SECRETS_DIR ?? "/mnt/secrets";

/**
 * Vault CSI Driver-ээр mount хийгдсэн secret уншина.
 *
 * @param key - Secret-ийн нэр (SecretProviderClass-д objectName-тэй тохирох)
 * @returns Secret утга (string)
 *
 * @example
 *   const host = vaultSecret("PGDB_HOST");
 */
export function vaultSecret(key: string): string {
  const filePath = path.join(SECRETS_DIR, key);

  try {
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, "utf8").trim();
    }
  } catch (err) {
    throw new Error(
      `[vault] Secret "${key}" файл уншихад алдаа гарлаа: ${
        err instanceof Error ? err.message : String(err)
      }`
    );
  }

  throw new Error(
    `[vault] Secret "${key}" олдсонгүй.\n` +
      `  - ${filePath} байгаа эсэхийг шалгана уу\n` +
      `  - SecretProviderClass дотор objectName: ${key} нэмэгдсэн эсэхийг шалгана уу`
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
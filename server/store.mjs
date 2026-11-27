import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dataDir = join(dirname(fileURLToPath(import.meta.url)), "data");
const filePath = join(dataDir, "apresentacoes.jsonl");

export async function appendPresentation({ nome, contato, mensagem }, storage) {
  const id = randomUUID();
  const receivedAt = new Date().toISOString();
  const record = JSON.stringify({ id, nome, contato, mensagem, receivedAt });
  if (storage === "blob") {
    const { put } = await import("@vercel/blob");
    await put(`apresentacoes/${id}.json`, record, {
      access: "private",
      contentType: "application/json",
    });
    return { id, receivedAt };
  }
  await mkdir(dataDir, { recursive: true });
  await appendFile(filePath, record + "\n", "utf8");
  return { id, receivedAt };
}

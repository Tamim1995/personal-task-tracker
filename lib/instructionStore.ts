export type InstructionKind = "video" | "pdf" | "youtube";
export type InstructionRecord = { id: string; kind: InstructionKind; name: string; createdAt: number; blob?: Blob; youtubeId?: string; mimeType?: string };
const DB_NAME = "daymark-instructions";
const STORE = "materials";
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
export async function listInstructions(): Promise<InstructionRecord[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE, "readonly").objectStore(STORE).getAll();
    request.onsuccess = () => resolve((request.result as InstructionRecord[]).sort((a,b) => b.createdAt-a.createdAt));
    request.onerror = () => reject(request.error);
  });
}
export async function saveInstruction(record: InstructionRecord) {
  const db = await openDb();
  return new Promise<void>((resolve, reject) => {
    const request = db.transaction(STORE, "readwrite").objectStore(STORE).put(record);
    request.onsuccess = () => resolve(); request.onerror = () => reject(request.error);
  });
}

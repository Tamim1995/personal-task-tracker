export type UserRole = "admin" | "employee";
export type AppUser = {
  id: string;
  username: string;
  role: UserRole;
  salt: string;
  passwordHash: string;
};

export const USER_STORAGE_KEY = "daymark-users";
export const TASK_STORAGE_KEY = "daymark-tasks";
export const DEFAULT_ADMIN = { username: "admin", password: "daymark123" } as const;

function toHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function derivePassword(password: string, saltHex: string) {
  const salt = new Uint8Array(saltHex.match(/.{1,2}/g)?.map((byte) => Number.parseInt(byte, 16)) ?? []);
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120_000, hash: "SHA-256" }, key, 256);
  return toHex(new Uint8Array(bits));
}

export async function makeUser(username: string, password: string, role: UserRole): Promise<AppUser> {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  return { id: crypto.randomUUID(), username: username.trim(), role, salt, passwordHash: await derivePassword(password, salt) };
}

export async function verifyPassword(user: AppUser, password: string) {
  return (await derivePassword(password, user.salt)) === user.passwordHash;
}

export function readUsers(): AppUser[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(USER_STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is AppUser => item && typeof item.id === "string" && typeof item.username === "string" && (item.role === "admin" || item.role === "employee") && typeof item.salt === "string" && typeof item.passwordHash === "string");
  } catch {
    return [];
  }
}

export function writeUsers(users: AppUser[]) {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(users));
}

export function readStoredTasks<T>(fallback: T): T {
  try {
    const stored = localStorage.getItem(TASK_STORAGE_KEY);
    return stored ? JSON.parse(stored) as T : fallback;
  } catch {
    return fallback;
  }
}

export function writeStoredTasks<T>(tasks: T) {
  localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks));
}

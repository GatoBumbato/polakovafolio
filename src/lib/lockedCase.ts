import type { Project } from '@/content/types';
import { fileUrl } from './address';

/** The encrypted file: AES-256-GCM, with the key derived from the access code by PBKDF2-SHA256. */
interface LockedFile {
  it: number;
  salt: string;
  iv: string;
  ct: string;
}

/** Inside: a JSON header, then the pictures and clips it names, back to back. */
interface Payload {
  case: Pick<Project, 'title' | 'role' | 'year' | 'category' | 'location' | 'hero' | 'blocks'>;
  /** What each file name stands for: [offset, length, MIME type] in the bytes after the header */
  files: Record<string, [number, number, string]>;
}

/** The field the access code is typed into; the button on the locked case's picture leads to it. */
export const CODE_FIELD_ID = 'lock-code';

export type UnlockError = 'insecure' | 'unavailable' | 'wrong-code';

export class UnlockFailed extends Error {
  constructor(readonly reason: UnlockError) {
    super(reason);
  }
}

const fromBase64 = (text: string) => Uint8Array.from(atob(text), (ch) => ch.charCodeAt(0));

/** Codes are typed in any case, with or without the dashes. */
const normalise = (code: string) => code.toUpperCase().replace(/[^A-Z0-9]/g, '');

async function fetchLocked(url: string): Promise<LockedFile> {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(String(response.status));
    return (await response.json()) as LockedFile;
  } catch {
    throw new UnlockFailed('unavailable');
  }
}

async function decrypt(file: LockedFile, code: string): Promise<Uint8Array<ArrayBuffer>> {
  const material = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(normalise(code)),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: fromBase64(file.salt), iterations: file.it, hash: 'SHA-256' },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  );
  try {
    return new Uint8Array(
      await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromBase64(file.iv) }, key, fromBase64(file.ct)),
    );
  } catch {
    throw new UnlockFailed('wrong-code');
  }
}

/** Replaces every file name in the case with a blob URL of that file. */
function withFileUrls<T>(value: T, urls: Record<string, string>): T {
  if (typeof value === 'string') return (urls[value] ?? value) as T;
  if (Array.isArray(value)) return value.map((item) => withFileUrls(item, urls)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withFileUrls(v, urls)])) as T;
  }
  return value;
}

/** Opens the locked case study with the access code and returns it, merged into the public project. */
export async function unlockProject(project: Project, code: string): Promise<Project> {
  if (!project.locked) return project;
  if (!window.crypto?.subtle) throw new UnlockFailed('insecure');

  const bytes = await decrypt(await fetchLocked(fileUrl(project.locked)), code);
  const headerLength = new DataView(bytes.buffer).getUint32(0, true);
  const payload = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + headerLength))) as Payload;

  const body = 4 + headerLength;
  const urls: Record<string, string> = {};
  for (const [name, [offset, length, type]] of Object.entries(payload.files)) {
    urls[name] = URL.createObjectURL(
      new Blob([bytes.subarray(body + offset, body + offset + length)], { type }),
    );
  }

  return { ...project, ...withFileUrls(payload.case, urls), locked: undefined };
}

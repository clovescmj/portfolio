// Password check shared by /aurelia and /aurelia/prototype, using the browser's own sign-in
// dialog. Each page sits in the repository only as ciphertext (payload.ts) and the password
// is stored nowhere: it is accepted if it decrypts the page. The user name is ignored.
// To change the pages or the password: node tools/lock.mjs, in the aurelia project.
import { createDecipheriv, pbkdf2 } from "node:crypto";
import { promisify } from "node:util";

type Payload = { iterations: number; salt: string; iv: string; data: string };

const derive = promisify(pbkdf2);
const noStore = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };

function challenge() {
  return new Response("Password required.", {
    status: 401,
    headers: { ...noStore, "WWW-Authenticate": 'Basic realm="Protected page", charset="UTF-8"' },
  });
}

export async function unlock(request: Request, payload: Payload) {
  if (!payload.data) return new Response("Not found.", { status: 404 });

  const [scheme, token] = (request.headers.get("authorization") ?? "").split(" ");
  if (scheme !== "Basic" || !token) return challenge();
  const credentials = Buffer.from(token, "base64").toString("utf8");
  const password = credentials.slice(credentials.indexOf(":") + 1);

  const bytes = (value: string) => Buffer.from(value, "base64");
  const data = bytes(payload.data);
  const key = await derive(password, bytes(payload.salt), payload.iterations, 32, "sha256");
  try {
    const decipher = createDecipheriv("aes-256-gcm", key, bytes(payload.iv));
    decipher.setAuthTag(data.subarray(-16));
    const html = Buffer.concat([decipher.update(data.subarray(0, -16)), decipher.final()]);
    return new Response(html, { headers: { ...noStore, "Content-Type": "text/html; charset=utf-8" } });
  } catch {
    return challenge();
  }
}

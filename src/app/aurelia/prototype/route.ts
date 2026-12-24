// Password-protected page at /aurelia/prototype. See unlock.ts.
import { unlock } from "../unlock";
import { payload } from "./payload";

export const GET = (request: Request) => unlock(request, payload);

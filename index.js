import { onRequest } from "firebase-functions/v2/https";
import { handler } from "./build/handler.js";

export const ssr = onRequest(handler);

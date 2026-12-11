import type { RequestHandler } from "./$types";

export const GET: RequestHandler = async () => new Response("you made a get request");

export const POST: RequestHandler = async () => new Response("you made a post request");

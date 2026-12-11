import type { RequestHandler } from "./$types";
import { executeGraphQL } from "../../graphql";

const PLAYGROUND_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width,initial-scale=1.0" />
	<title>GraphQL Playground</title>
</head>
<body style="font-family: system-ui, sans-serif; max-width: 720px; margin: 2rem auto; padding: 0 1rem;">
	<h1>GraphQL Endpoint</h1>
	<p>Send a <code>POST</code> request to <code>/graphql</code> with JSON <code>{"query": "{ helloWorld }"}</code> or test below:</p>
	<textarea id="q" rows="4" style="width: 100%; font-family: monospace;">{ helloWorld }</textarea>
	<button id="run" style="margin-top: 0.5rem; padding: 0.5rem 1rem;">Run Query</button>
	<pre id="out" style="background: #f4f4f5; padding: 1rem; margin-top: 1rem;"></pre>
	<script>
		document.getElementById("run").addEventListener("click", async () => {
			const query = document.getElementById("q").value;
			const res = await fetch("/graphql", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ query })
			});
			document.getElementById("out").textContent = JSON.stringify(await res.json(), null, 2);
		});
	</script>
</body>
</html>`;

export const GET: RequestHandler = async ({ url }) => {
	const query = url.searchParams.get("query");
	if (query) {
		const operationName = url.searchParams.get("operationName") ?? undefined;
		const variablesParam = url.searchParams.get("variables");
		const variables = variablesParam ? (JSON.parse(variablesParam) as Record<string, unknown>) : undefined;
		const result = await executeGraphQL(query, variables, operationName);
		return Response.json(result);
	}
	return new Response(PLAYGROUND_HTML, {
		headers: { "Content-Type": "text/html; charset=utf-8" },
	});
};

export const POST: RequestHandler = async ({ request }) => {
	const body = (await request.json()) as {
		query?: string;
		variables?: Record<string, unknown>;
		operationName?: string;
	};
	if (!body.query || typeof body.query !== "string") {
		return Response.json({ errors: [{ message: "Missing GraphQL query string" }] }, { status: 400 });
	}
	const result = await executeGraphQL(body.query, body.variables, body.operationName);
	return Response.json(result);
};

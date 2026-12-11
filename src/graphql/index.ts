import "reflect-metadata";
import { graphql, type ExecutionResult, type GraphQLSchema } from "graphql";
import { Query, Resolver, buildSchema } from "type-graphql";

@Resolver()
export class HelloWorldResolver {
	@Query(() => String, { description: "Example thing to query" })
	async helloWorld(): Promise<string> {
		return "Hello world!";
	}
}

let schemaPromise: Promise<GraphQLSchema> | undefined;

export const getSchema = (): Promise<GraphQLSchema> => {
	if (!schemaPromise) {
		schemaPromise = buildSchema({
			resolvers: [HelloWorldResolver],
			validate: false,
		});
	}
	return schemaPromise;
};

export const executeGraphQL = async (
	query: string,
	variableValues?: Record<string, unknown>,
	operationName?: string,
): Promise<ExecutionResult> => {
	const schema = await getSchema();
	return graphql({
		schema,
		source: query,
		variableValues,
		operationName,
	});
};

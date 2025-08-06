import { DurableObject } from "cloudflare:workers";
import * as Sentry from "@sentry/cloudflare";

class MyDurableObjectBase extends DurableObject<Env> {
	constructor(ctx: DurableObjectState, env: Env) {
		super(ctx, env);
	}

	async sayHello(name: string): Promise<string> {
		return "Hello, " + name;
	}
}

export const MyDurableObject = Sentry.instrumentDurableObjectWithSentry(
	(env: Env) => ({
	  dsn: env.SENTRY_DSN,
	  tracesSampleRate: 1.0,
	}),
	MyDurableObjectBase,
);

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const id: DurableObjectId = env.MY_DURABLE_OBJECT.idFromName("foo");

		const stub = env.MY_DURABLE_OBJECT.get(id);

		const greeting = await stub.sayHello("world");

		return new Response(greeting);
	},
} satisfies ExportedHandler<Env>;

import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	BETTER_AUTH_SECRET: {},
	YOTO_CLIENT_ID: {},
	YOTO_CLIENT_SECRET: {}
});

import { BETTER_AUTH_SECRET, YOTO_CLIENT_ID, YOTO_CLIENT_SECRET } from '$app/env/private';
import { getRequestEvent } from '$app/server';
import { betterAuth } from 'better-auth/minimal';
import { genericOAuth } from 'better-auth/plugins';
import { sveltekitCookies } from 'better-auth/svelte-kit';

if (!BETTER_AUTH_SECRET || !YOTO_CLIENT_ID || !YOTO_CLIENT_SECRET) {
	throw new Error('Missing required auth environment variables. Copy .env.example to .env and set every value.');
}

export const auth = betterAuth({
	baseURL: {
		allowedHosts: ['localhost:3000', 'localhost:5173', 'localhost:5174', '*.netlify.app']
	},
	secret: BETTER_AUTH_SECRET,
	account: {
		storeAccountCookie: true,
		storeStateStrategy: 'cookie'
	},
	session: {
		cookieCache: {
			enabled: true,
			maxAge: 60 * 60 * 24 * 7,
			refreshCache: true,
			strategy: 'jwe'
		}
	},
	plugins: [
		genericOAuth({
			config: [
				{
					providerId: 'yoto',
					// Not using `discoveryUrl` deliberately: better-auth's genericOAuth plugin
					// unconditionally overwrites `userInfoUrl` with the discovery document's
					// `userinfo_endpoint` whenever `discoveryUrl` is set, which would silently undo the
					// override below. Auth0's native `/userinfo` also isn't available to strict-mode
					// third-party clients at all, so discovery can't be used here regardless.
					authorizationUrl: 'https://login.yotoplay.com/authorize',
					tokenUrl: 'https://login.yotoplay.com/oauth/token',
					clientId: YOTO_CLIENT_ID,
					clientSecret: YOTO_CLIENT_SECRET,
					scopes: [
						'openid',
						'offline_access',
						'user:content:view',
						'user:profile:view',
						'user:email:view'
					],
					authorizationUrlParams: {
						audience: 'https://api.yotoplay.com'
					},
					tokenUrlParams: {
						audience: 'https://api.yotoplay.com'
					},
					userInfoUrl: 'https://api.yotoplay.com/user/info'
				}
			]
		}),
		sveltekitCookies(getRequestEvent)
	]
});

import { auth } from '#lib/auth.js';
import { redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load = (({ locals }) => {
	console.log('[auth] Loading example page', {
		hasUser: Boolean(locals.user),
		userId: locals.user?.id
	});

	return {
		user: locals.user ?? null
	};
}) satisfies PageServerLoad;

export const actions = {
	signInWithYoto: async ({ request }) => {
		console.log('[auth] Starting Yoto sign-in');

		const data = await auth.api.signInSocial({
			headers: request.headers,
			body: {
				provider: 'yoto',
				callbackURL: '/'
			}
		});

		if (!data.url) {
			throw new Error('Yoto sign-in did not return a redirect URL');
		}

		redirect(303, data.url, { external: ['https://login.yotoplay.com'] });
	},
	signOut: async ({ request }) => {
		console.log('[auth] Signing out');

		await auth.api.signOut({
			headers: request.headers
		});

		redirect(303, '/');
	}
} satisfies Actions;

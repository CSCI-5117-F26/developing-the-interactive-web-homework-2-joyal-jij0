import type { Handle } from '@sveltejs/kit/hooks';
import { connectDB } from '#lib/server/db.ts';
import { auth } from '#lib/auth.ts'
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/env';

export const handle: Handle = async ({ event, resolve }) => {
	await connectDB();

	const session = await auth.api.getSession({
		headers: event.request.headers 
	}); 

	event.locals.session = session?.session ?? null; 
	event.locals.user = session?.user ?? null; 

	return svelteKitHandler({ event, resolve, auth, building });
};
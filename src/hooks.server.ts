import type { Handle } from '@sveltejs/kit/hooks';
import { connectDB } from '#lib/server/db.ts';

export const handle: Handle = async ({ event, resolve }) => {
	await connectDB();
	return resolve(event);
};
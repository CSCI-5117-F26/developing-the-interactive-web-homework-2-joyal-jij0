import { redirect } from '@sveltejs/kit';
import { Todo } from '#lib/server/models/todo.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(302, '/');
	}

	const todos = await Todo.find({ userId: locals.user.id, done: true })
		.sort({ createdAt: -1 })
		.lean();

	return {
		todos: todos.map((t) => ({
			id: t._id.toString(),
			text: t.text
		}))
	};
};
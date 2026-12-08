import { fail, redirect } from '@sveltejs/kit';
import mongoose from 'mongoose';
import { Todo } from '#lib/server/models/todo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(302, '/');
	}

	const todos = await Todo.find({ userId: locals.user.id, done: false })
		.sort({ createdAt: -1 })
		.lean();

	return {
		todos: todos.map((t) => ({
			id: t._id.toString(),
			text: t.text
		}))
	};
};

export const actions: Actions = {
	create: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(302, '/');
		}

		const data = await request.formData();
		const rawText = data.get('text');
		const text = typeof rawText === 'string' ? rawText.trim() : '';

		if (!text) {
			return fail(400, { error: 'To-do text cannot be empty.' });
		}

		await Todo.create({
			userId: locals.user.id,
			text
		});
	},

	markDone: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(302, '/');
		}

		const data = await request.formData();
		const rawId = data.get('id');
		const id = typeof rawId === 'string' ? rawId : '';

		if (!mongoose.isValidObjectId(id)) {
			return fail(400, { error: 'Invalid to-do id.' });
		}

		await Todo.updateOne({ _id: id, userId: locals.user.id }, { $set: { done: true } });
	}
};
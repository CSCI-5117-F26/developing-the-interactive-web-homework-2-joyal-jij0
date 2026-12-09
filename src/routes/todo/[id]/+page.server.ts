import { error, fail, redirect } from '@sveltejs/kit';
import mongoose from 'mongoose';
import { Category } from '#lib/server/models/category.ts';
import { Todo } from '#lib/server/models/todo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	if (!locals.user) {
		redirect(302, '/');
	}

	if (!mongoose.isValidObjectId(params.id)) {
		error(404, 'To-do not found');
	}

	const [todo, categories] = await Promise.all([
		Todo.findOne({ _id: params.id, userId: locals.user.id }).lean(),
		Category.find({ userId: locals.user.id }).sort({ name: 1 }).lean()
	]);

	if (!todo) {
		error(404, 'To-do not found');
	}

	return {
		todo: {
			id: todo._id.toString(),
			text: todo.text,
			done: todo.done,
			category: todo.category ?? ''
		},
		categories: categories.map((c) => c.name)
	};
};

export const actions: Actions = {
	save: async ({ request, locals, params }) => {
		if (!locals.user) {
			redirect(302, '/');
		}

		if (!mongoose.isValidObjectId(params.id)) {
			error(404, 'To-do not found');
		}

		const data = await request.formData();
		const rawText = data.get('text');
		const text = typeof rawText === 'string' ? rawText.trim() : '';

		if (!text) {
			return fail(400, { error: 'To-do text cannot be empty.' });
		}

		const rawCategory = data.get('category');
		const category = typeof rawCategory === 'string' && rawCategory.trim() ? rawCategory.trim() : null;

		await Todo.updateOne(
			{ _id: params.id, userId: locals.user.id },
			{ $set: { text, category } }
		);

		return { saved: true };
	},

	markDone: async ({ locals, params }) => {
		if (!locals.user) {
			redirect(302, '/');
		}

		if (!mongoose.isValidObjectId(params.id)) {
			error(404, 'To-do not found');
		}

		await Todo.updateOne({ _id: params.id, userId: locals.user.id }, { $set: { done: true } });
	}
};
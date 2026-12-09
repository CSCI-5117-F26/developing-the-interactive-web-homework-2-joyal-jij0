import { error, fail, redirect } from '@sveltejs/kit';
import mongoose from 'mongoose';
import { Category } from '#lib/server/models/category.ts';
import { Todo } from '#lib/server/models/todo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	if (!locals.user) {
		redirect(302, '/');
	}

	const category = await Category.findOne({
		userId: locals.user.id,
		name: params.category
	}).lean();

	if (!category) {
		error(404, 'Category not found');
	}

	const todos = await Todo.find({
		userId: locals.user.id,
		done: false,
		category: params.category
	})
		.sort({ createdAt: -1 })
		.lean();

	return {
		category: params.category,
		todos: todos.map((t) => ({
			id: t._id.toString(),
			text: t.text
		}))
	};
};

export const actions: Actions = {
	create: async ({ request, locals, params }) => {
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
			text,
			category: params.category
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
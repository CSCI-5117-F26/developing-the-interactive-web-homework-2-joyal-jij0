import { fail, redirect } from '@sveltejs/kit';
import mongoose from 'mongoose';
import { Category } from '#lib/server/models/category.ts';
import { Todo } from '#lib/server/models/todo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(302, '/');
	}

	const [todos, categories] = await Promise.all([
		Todo.find({ userId: locals.user.id, done: false }).sort({ createdAt: -1 }).lean(),
		Category.find({ userId: locals.user.id }).sort({ name: 1 }).lean()
	]);

	return {
		todos: todos.map((t) => ({
			id: t._id.toString(),
			text: t.text,
			category: t.category ?? null
		})),
		categories: categories.map((c) => ({
			id: c._id.toString(),
			name: c.name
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

		const rawCategory = data.get('category');
		const category =
			typeof rawCategory === 'string' && rawCategory.trim() ? rawCategory.trim() : null;

		await Todo.create({
			userId: locals.user.id,
			text,
			category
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
	},

	createCategory: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(302, '/');
		}

		const data = await request.formData();
		const rawName = data.get('name');
		const name = typeof rawName === 'string' ? rawName.trim() : '';

		if (!name) {
			return fail(400, { categoryError: 'Category name cannot be empty.' });
		}

		const existing = await Category.findOne({ userId: locals.user.id, name }).lean();
		if (existing) {
			return fail(400, { categoryError: 'Category already exists.' });
		}

		await Category.create({ userId: locals.user.id, name });
	},

	deleteCategory: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(302, '/');
		}

		const data = await request.formData();
		const rawName = data.get('name');
		const name = typeof rawName === 'string' ? rawName : '';

		if (!name) {
			return fail(400, { categoryError: 'Invalid category.' });
		}

		await Promise.all([
			Category.deleteOne({ userId: locals.user.id, name }),
			Todo.updateMany({ userId: locals.user.id, category: name }, { $set: { category: null } })
		]);
	}
};
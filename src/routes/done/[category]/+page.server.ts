import { error, redirect } from '@sveltejs/kit';
import { Category } from '#lib/server/models/category.ts';
import { Todo } from '#lib/server/models/todo.ts';
import type { PageServerLoad } from './$types';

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
		done: true,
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
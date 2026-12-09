import mongoose, { type InferSchemaType } from 'mongoose';

const todoSchema = new mongoose.Schema(
	{
		userId: { type: String, required: true, index: true },
		text: { type: String, required: true, trim: true },
		done: { type: Boolean, default: false },
		category: { type: String, default: null }
	},
	{ timestamps: true }
);

todoSchema.index({ userId: 1, done: 1, createdAt: -1 });

export type TodoDoc = InferSchemaType<typeof todoSchema>;

export const Todo = (mongoose.models.Todo as mongoose.Model<TodoDoc> | undefined) ?? mongoose.model<TodoDoc>('Todo', todoSchema);
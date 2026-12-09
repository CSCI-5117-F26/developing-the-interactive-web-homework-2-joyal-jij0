import mongoose, { type InferSchemaType } from 'mongoose';

const categorySchema = new mongoose.Schema(
	{
		userId: { type: String, required: true, index: true },
		name: { type: String, required: true, trim: true }
	},
	{ timestamps: true }
);

categorySchema.index({ userId: 1, name: 1 }, { unique: true });

export type CategoryDoc = InferSchemaType<typeof categorySchema>;

export const Category = (mongoose.models.Category as mongoose.Model<CategoryDoc> | undefined) ?? mongoose.model<CategoryDoc>('Category', categorySchema);
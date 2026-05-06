import mongoose, { Schema } from 'mongoose';

const taskSchema = mongoose.Schema({
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
    userId: { type: Schema.Types.ObjectId, ref: 'tbl_users', required: true },
    is_delete: { type: String, enum: ['0', '1'], default: '0' },
}, { timestamps: true });

const taskModel = mongoose.model('tbl_tasks', taskSchema);
export default taskModel;

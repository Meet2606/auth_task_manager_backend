import mongoose from 'mongoose';

const userSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    is_active: { type: String, enum: ['0', '1'], default: '1' },
    is_delete: { type: String, enum: ['0', '1'], default: '0' },
}, { timestamps: true });

const userModel = mongoose.model('tbl_users', userSchema);
export default userModel;

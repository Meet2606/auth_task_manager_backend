import mongoose from 'mongoose';
import GLOBALS from './constants.js';

mongoose.connect(GLOBALS.DB_URL);

const db = mongoose.connection;
db.on('error', (err) => console.log('❌ MongoDB Connection Error:', err));
db.once('open', () => console.log('✅ MongoDB Connected Successfully'));

export default mongoose;

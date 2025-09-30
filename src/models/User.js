import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, trim: true, lowercase: true, unique: true },
  password: { type: String, required: true },
  created:  { type: Date, default: Date.now },
  updated:  { type: Date, default: Date.now }
}, { versionKey: false });

userSchema.pre('findOneAndUpdate', function(next) {
  this.set({ updated: new Date() });
  next();
});

export default mongoose.model('User', userSchema);

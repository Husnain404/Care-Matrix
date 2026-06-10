import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'lab_technician', 'receptionist'],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Method to compare passwords
UserSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

UserSchema.path('username').validate(async (username) => {
  const usernameCount = await mongoose.models.User.countDocuments({ username });
  return !usernameCount;
}, 'Username already exists');

UserSchema.path('role').validate((role) => {
  return ['admin', 'lab_technician', 'receptionist'].includes(role);
}, 'Invalid user role');

// Export as ES Module
const User = mongoose.model('User', UserSchema);
export default User;
import { getModel } from '../config/db.js';

const userSchemaDefinition = {
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'customer' }, 
  passwordResetToken: { type: String, default: null },
  passwordResetExpires: { type: Date, default: null }
};

const User = getModel('User', userSchemaDefinition);

export default User;

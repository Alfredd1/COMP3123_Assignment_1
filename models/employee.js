const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  first_name: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
  },
  last_name: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
  },
  position: {
    type: String,
    default: '',
    trim: true,
  },
  salary: {
    type: Number,
    default: 0,
  },
  date_of_joining: {
    type: Date,
    default: Date.now,
  },
  department: {
    type: String,
    default: '',
    trim: true,
  },
  profile_picture: {
    type: String,
    default: '',
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  updated_at: {
    type: Date,
    default: Date.now,
  },
});

const emp = mongoose.model('Employee', employeeSchema);

module.exports = emp;

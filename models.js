// models/Student.js
const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Student name is required'],
        trim: true,
    },
    age: {
        type: Number,
        required: [true, 'Age is required'],
        min: [10, 'Students must be at least 10 years old']
    },
    course: {
        type: String,
        required: [true, 'Course is required'],
        enum: ['CSE', 'ECE', 'MECH', 'CIVIL', 'IT'] // Restricted set of values
    },
    enrollmentDate: {
        type: Date,
        default: Date.now
    }
});

const Student = mongoose.model('Student', StudentSchema);
module.exports = Student;
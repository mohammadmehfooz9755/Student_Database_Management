// controllers/studentController.js
const Student = require('../models/Student');

// --- 1. CREATE: Add a new student (POST /api/students) ---
const createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body); // Mongoose shorthand for new Student() and .save()
        res.status(201).json({ success: true, data: student });
    } catch (error) {
        // Handle validation errors from Mongoose
        if (error.name === 'ValidationError') {
            return res.status(400).json({ success: false, error: error.message });
        }
        res.status(500).json({ success: false, error: 'Server error creating student.' });
    }
};

// --- 2. READ ALL: Retrieve all students (GET /api/students) ---
const getStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({ name: 1 }); // Sort by name alphabetically
        res.status(200).json({ success: true, count: students.length, data: students });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server error retrieving students.' });
    }
};

// --- 3. READ SINGLE: Retrieve a student by ID (GET /api/students/:id) ---
const getStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({ success: false, error: 'Student not found.' });
        }

        res.status(200).json({ success: true, data: student });
    } catch (error) {
        // Handle invalid ID format
        if (error.kind === 'ObjectId') {
            return res.status(400).json({ success: false, error: 'Invalid Student ID.' });
        }
        res.status(500).json({ success: false, error: 'Server error retrieving student.' });
    }
};

// --- 4. UPDATE: Update a student by ID (PUT /api/students/:id) ---
const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            {
                new: true, // Return the updated document
                runValidators: true // Enforce schema validation on update
            }
        );

        if (!student) {
            return res.status(404).json({ success: false, error: 'Student not found.' });
        }

        res.status(200).json({ success: true, data: student });
    } catch (error) {
        if (error.kind === 'ObjectId' || error.name === 'ValidationError') {
            return res.status(400).json({ success: false, error: error.message || 'Invalid data or ID.' });
        }
        res.status(500).json({ success: false, error: 'Server error updating student.' });
    }
};

// --- 5. DELETE: Delete a student by ID (DELETE /api/students/:id) ---
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ success: false, error: 'Student not found.' });
        }

        // 204 No Content is standard for successful DELETE
        res.status(204).send({ success: true, data: {} }); 
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(400).json({ success: false, error: 'Invalid Student ID.' });
        }
        res.status(500).json({ success: false, error: 'Server error deleting student.' });
    }
};

module.exports = {
    createStudent,
    getStudents,
    getStudent,
    updateStudent,
    deleteStudent
};
// routes/studentRoutes.js
const express = require('express');
const { 
    createStudent, 
    getStudents, 
    getStudent, 
    updateStudent, 
    deleteStudent 
} = require('../controllers/studentController');

const router = express.Router();

// Define routes using the router object
// GET /api/students  - Get all students
// POST /api/students - Create a new student
router.route('/')
    .get(getStudents)
    .post(createStudent);

// GET /api/students/:id - Get single student
// PUT /api/students/:id - Update student
// DELETE /api/students/:id - Delete student
router.route('/:id')
    .get(getStudent)
    .put(updateStudent)
    .delete(deleteStudent);

module.exports = router;
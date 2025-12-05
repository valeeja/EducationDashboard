const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

// Middlewares
app.use(express.json());
app.use(cors());

// Initial Data (In-memory storage)
// Mainne kuch aur students add kiye hain taake list thodi badi lage
let students = [
    { id: 1, name: "Ali", attendance: 85, grade: 90 },
    { id: 2, name: "Sara", attendance: 92, grade: 95 },
    { id: 3, name: "Ahmed", attendance: 75, grade: 78 },
    { id: 4, name: "Usman", attendance: 88, grade: 87 },
    { id: 5, name: "Kiran", attendance: 95, grade: 97 },
    { id: 6, name: "Hina", attendance: 67, grade: 72 },
    { id: 7, name: "Bilal", attendance: 80, grade: 83 },
    { id: 8, name: "Zara", attendance: 90, grade: 92 },
    { id: 9, name: "Junaid", attendance: 72, grade: 70 },
    { id: 10, name: "Mehak", attendance: 97, grade: 98 },
    { id: 11, name: "Farhan", attendance: 68, grade: 65 },
    { id: 12, name: "Shan", attendance: 85, grade: 88 },
    { id: 13, name: "Rehan", attendance: 78, grade: 80 },
    { id: 14, name: "Maya", attendance: 89, grade: 90 },
    { id: 15, name: "Taha", attendance: 82, grade: 84 },
    { id: 16, name: "Waleed", attendance: 55, grade: 60 },
    { id: 17, name: "Sana", attendance: 99, grade: 99 },
    { id: 18, name: "Omar", attendance: 70, grade: 75 },
    { id: 19, name: "Ayesha", attendance: 88, grade: 91 },
    { id: 20, name: "Faisal", attendance: 79, grade: 86 }, // Total 20 Students
];

// Helper function to calculate stats
const calculateStats = () => {
    const total = students.length;
    if (total === 0) {
        return {
            totalStudents: 0,
            avgAttendance: "0.00",
            avgGrade: "0.00",
            topPerformer: "N/A",
            lowAttendanceCount: 0,
        };
    }
    
    const totalAttendance = students.reduce((sum, s) => sum + s.attendance, 0);
    const totalGrade = students.reduce((sum, s) => sum + s.grade, 0);
    
    const avgAttendance = (totalAttendance / total).toFixed(2);
    const avgGrade = (totalGrade / total).toFixed(2);
    
    // Top performer check (Highest Grade)
    const top = students.reduce((a, b) => (a.grade > b.grade ? a : b));
    
    // Low attendance count (Attendance < 75%)
    const lowAttendance = students.filter((s) => s.attendance < 75).length;

    return {
        totalStudents: total,
        avgAttendance,
        avgGrade,
        topPerformer: top.name,
        lowAttendanceCount: lowAttendance,
    };
};

// --- API Routes ---

// Get all students
app.get("/students", (req, res) => {
    res.json(students);
});

// Add a new student
app.post("/students", (req, res) => {
    const { name, attendance, grade } = req.body;
    
    if (!name || typeof attendance !== 'number' || typeof grade !== 'number') {
        return res.status(400).json({ message: "Invalid data." });
    }

    const newStudent = {
        id: Date.now(),
        name,
        attendance,
        grade,
    };
    students.push(newStudent);
    res.status(201).json({ message: "Student added successfully", student: newStudent });
});

// Update a student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, attendance, grade } = req.body;

    if (!name || typeof attendance !== 'number' || typeof grade !== 'number') {
        return res.status(400).json({ message: "Invalid data for update." });
    }
    
    students[index] = { 
        id, 
        name, 
        attendance, 
        grade 
    };

    res.json({ message: "Student updated successfully", student: students[index] });
});

// Delete a student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const initialLength = students.length;
    
    students = students.filter((s) => s.id !== id);
    
    if (students.length === initialLength) {
        return res.status(404).json({ message: "Student not found for deletion" });
    }
    
    res.json({ message: "Student deleted successfully" });
});

// Get dashboard statistics
app.get("/stats", (req, res) => {
    const stats = calculateStats();
    res.json(stats);
});

// Start the server
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
const express = require('express');
const fs = require('fs');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/GetStudents', (req, res) => {
    fs.readFile('./Students.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: "Error reading Students.json"
            });
        }

        res.status(200).json({
            status: true,
            statusCode: 200,
            requestedAt: new Date().toISOString(),
            requestUrl: req.originalUrl,
            requestMethod: req.method,
            studentData: JSON.parse(data)
        });
    });
});

app.listen(port, () => {
    console.log("Server running on port 3000");
});
app.get('/GetStudent/:id', (req, res) => {
    fs.readFile('./Students.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                message: "Error reading Students.json"
            });
        }

        const students = JSON.parse(data);
        const student = students["Student" + req.params.id];

        if (student) {
            res.json(student);
        } else {
            res.status(404).json({
                message: "Student Not Found"
            });
        }
    });
});
app.post('/AddStudent/:id/:name/:Age/:Qual/:Email', (req, res) => {
    console.log("POST called");

    fs.readFile(__dirname + "/Students.json", "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({
                message: "Error reading Students.json"
            });
        }

        data = JSON.parse(data);

        const newstudent = {
            name: req.params.name,
            Age: req.params.Age,
            Qualification: req.params.Qual,
            Email: req.params.Email,
            id: req.params.id
        };

        const studentdata = "Student" + req.params.id;

        data[studentdata] = newstudent;

        res.json(data);
    });
});
app.delete('/delete/:id', function (req, res) {
    fs.readFile(__dirname + "/Students.json", 'utf8', function (err, data) {
        if (err) {
            return res.status(500).json({ message: "Error reading file" });
        }

        data = JSON.parse(data);

        const student = "Student" + req.params.id;

        if (!data[student]) {
            return res.status(404).json({ message: "Student Not Found" });
        }

        delete data[student];

        console.log("DELETE called");
        res.json(data);
    });
});

const express = require("express");
const cors = require("cors");
const Books = require("./BooksSchema");
const connectDB = require("./MongoDBConnect");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

connectDB();

// Default page
app.get("/", (req, res) => {
    res.send("Online Library Server is running");
});

// Display all books
app.get("/allbooks", async (req, res) => {
    try {
        const books = await Books.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Display a single book
app.get("/getbook/:id", async (req, res) => {
    try {
        const book = await Books.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        res.json(book);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add a new book
app.post("/addbooks", async (req, res) => {
    try {
        const newbook = new Books(req.body);
        await newbook.save();

        res.status(200).json({
            books: "book added successfully"
        });
    } catch (error) {
        res.status(400).send("adding new book failed");
    }
});

// Update a book
app.post("/updatebook/:id", async (req, res) => {
    try {
        const update = {
            booktitle: req.body.booktitle,
            PubYear: req.body.PubYear,
            author: req.body.author,
            Topic: req.body.Topic,
            formate: req.body.formate
        };

        const updatedBook = await Books.findByIdAndUpdate(
            req.params.id,
            { $set: update },
            { new: true, runValidators: true }
        );

        if (!updatedBook) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book updated successfully",
            book: updatedBook
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete a book
app.post("/deleteBook/:id", async (req, res) => {
    try {
        const deletedBook = await Books.findByIdAndDelete(
            req.params.id
        );

        if (!deletedBook) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        res.status(200).send("Book Deleted");
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Your routes here

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

let books = [];

app.get('/whoami', (req, res) => {
    res.status(200).json({ studentNumber: 2800630});
});

app.get('/books', (req, res) => {
    res.status(200).json(books);
});

app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === req.params.id);

    if (!book){
        return res.status(404).json({ error: "Book not found"});
    }
    res.status(200).json(book);
});

app.post('/books', (req, res) => {
    const {id, title, details} = req.body;

    if (!id || !title){
        return res.status(400).json({ error: "Missing required fields"});
    }

    const book = {
        id,
        title,
        details: details || []
    };
    books.push(book);
    res.status(201).json(book);
});

app.put('/books/:id', (req, res) => {
    const book = books.find(b=>b.id === req.params.id);

    if (!book){
        return res.status(404).json({ error: "Book not found"});
    }

    const {title} = req.body;
    if (title){
        book.title = title;
    }

    res.status(200).json(book);
});

app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b=>b.id === req.params.id);

    if (index === -1){
        return res.status(404).json({ error: "Book not found"});
    }

    books.splice(index, 1);
    res.status(200).json({message: "Book deleted"});
});

app.post('/books/:id/details', (req, res) => {
    const book = books.find(b=>b.id === req.params.id);

    if (!book){
        return res.status(404).json({ error: "Book not found"});
    }

    const {id, author, genre, publicationYear} = req.body;

    const details = {
        id,
        author,
        genre,
        publicationYear
    };

    book.details.push(details);

    res.status(201).json(book);
});

app.delete('/books/:id/details/:detailID', (req, res) => {
    const book = books.find(b=>b.id === req.params.id);

    if (!book){
        return res.status(404).json({ error: "Book or detail not found"});
    }

    const detailIndex = book.details.findIndex(d=>d.id = req.params.id);
    
    if (detailIndex === -1){
        return res.status(404).json({ error: "Book or detail not found"});
    }

    book.details.splice(detailIndex, 1);

    res.status(200).json({message: "Book deleted"});
});


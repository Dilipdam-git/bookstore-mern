
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
function BookList() {
    const [search, setSearch] = useState('');
    
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch all books
    useEffect(() => {
    axios.get('http://localhost:5000/api/books')
        .then(response => {
            setBooks(response.data);
            setLoading(false);
        })
        .catch(error => {
            console.log(error);
            setLoading(false);
        });
}, []);
const handleSearch = () => {
    axios.get(`http://localhost:5000/api/books/search?query=${search}`)
        .then(response => setBooks(response.data))
        .catch(error => console.log(error));
};
const handleReset = () => {
    setSearch('');

    axios.get('http://localhost:5000/api/books')
        .then(response => setBooks(response.data))
        .catch(error => console.log(error));
};
    // Delete a book
    const handleDelete = (id) => {
        axios.delete(`http://localhost:5000/api/books/${id}`)
            .then(() => {
                setBooks(prevBooks =>
                    prevBooks.filter(book => book._id !== id)
                );
            })
            .catch(error => console.log(error));
    };

    return (
        <div>
            <Link to="/add" className="btn btn-primary mb-3">
                Add New Book
            </Link>
          {/* <div className="d-flex mb-3">
    <input
        type="text"
        className="form-control me-2"
        placeholder="Search by title or author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />

    <Button onClick={handleSearch}>
        Search
    </Button>
</div> */}
<div className="d-flex mb-3">
    <input
        type="text"
        className="form-control me-2"
        placeholder="Search by title or author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />

    <Button onClick={handleSearch} className="me-2">
        Search
    </Button>

    <Button variant="secondary" onClick={handleReset}>
        Reset
    </Button>
</div>
{loading ? (
    <h4>Loading books...</h4>
) : (
                <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Description</th>
                        <th>Publisher Year</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {books.map(book => (
                        <tr key={book._id}>
                            <td>{book.title}</td>
                            <td>{book.author}</td>
                            <td>{book.description}</td>
                            <td>{book.publisherYear}</td>
                            <td>
                                <Link
                                    to={`/edit/${book._id}`}
                                    className="btn btn-warning me-2"
                                >
                                    Edit
                                </Link>

                                <Button
                                    variant="danger"
                                    onClick={() => handleDelete(book._id)}
                                >
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
)}
        </div>
    );
}

export default BookList;

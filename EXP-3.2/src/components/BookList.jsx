import React from 'react';
import BookItem from './BookItem';

const BookList = ({ books, onRemoveBook }) => {
    if (books.length === 0) {
        return <p className="no-books">No books found.</p>;
    }

    return (
        <div className="book-list">
            {books.map((book) => (
                <BookItem key={book.id} book={book} onRemoveBook={onRemoveBook} />
            ))}
        </div>
    );
};

export default BookList;

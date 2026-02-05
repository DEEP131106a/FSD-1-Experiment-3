import React from 'react';

const BookItem = ({ book, onRemoveBook }) => {
    return (
        <div className="book-item">
            <div className="book-info">
                <h3>{book.title}</h3>
                <p>by {book.author}</p>
            </div>
            <button className="remove-btn" onClick={() => onRemoveBook(book.id)}>
                Remove
            </button>
        </div>
    );
};

export default BookItem;

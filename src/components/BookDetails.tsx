
import React from 'react';

const BookDetails = ({ book }: { book: any }) => {
  return (
    <div className="book-details">
      <div className="book-image">
        <img src={book.imageUrl} alt={book.title} />
      </div>
      <div className="book-info">
        <h1>{book.title}</h1>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Price:</strong> {book.salePrice ? book.salePrice : book.price} ₫</p>
        <div className="rating">{book.rating} ⭐</div>
        <button>Add to Cart</button>
      </div>
      <div className="book-description">
        <h2>Description</h2>
        <p>{book.shortDescription}</p>
        <button>See Full Description</button>
      </div>
    </div>
  );
};

export default BookDetails;

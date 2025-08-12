
import React, { useEffect, useState } from 'react';

const SimilarBooks = ({ category }: { category: string }) => {
  const [similarBooks, setSimilarBooks] = useState<any[]>([]);

  useEffect(() => {
    fetch(`/api/books?category=${category}`)
      .then(response => response.json())
      .then(data => setSimilarBooks(data))
      .catch(error => console.error('Error fetching similar books:', error));
  }, [category]);

  return (
    <div className="similar-books">
      <h2>Similar Books</h2>
      <div className="book-list">
        {similarBooks.map((book: any) => (
          <div key={book.id} className="book-card">
            <h3>{book.title}</h3>
            <img src={book.imageUrl} alt={book.title} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimilarBooks;

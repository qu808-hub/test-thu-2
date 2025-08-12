
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import BookDetails from '../components/BookDetails';
import SimilarBooks from '../components/SimilarBooks';

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/books/${id}`)
      .then(response => response.json())
      .then(data => setBook(data))
      .catch(error => console.error('Error fetching book:', error));
  }, [id]);

  if (!book) return <div>Loading...</div>;

  return (
    <div className="product-page">
      <BookDetails book={book} />
      <SimilarBooks category={book.category} />
    </div>
  );
};

export default ProductPage;

import React from "react";

function BookCard({ book }) {
  return (
    <div className="book-card" style={{border: "1px solid #ccc", borderRadius: "10px", padding: "15px", margin: "10px", width: "200px"}}>
      {book.cover_image?.length > 0 && (
        <img
          src={book.cover_image[0].url}
          alt={book.title}
          style={{ width: "100%", borderRadius: "5px", marginBottom: "10px" }}
        />
      )}
      <h3>{book.title}</h3>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre}</p>
      <p><strong>Year:</strong> {book.published_year}</p>
      <p><strong>Status:</strong> {book.status}</p>
    </div>
  );
}

export default BookCard;
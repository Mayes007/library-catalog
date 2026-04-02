import React, { useEffect, useState } from "react";
import pb from "../services/pocketbase";

function Books() {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const fetchBooks = async () => {
      const data = await pb.collection("books").getFullList();
      setBooks(data);
    };
    fetchBooks();
  }, []);

  const filteredBooks = books.filter(book => filter === "All" ? true : book.status === filter);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Books</h2>

      <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginBottom: "30px", flexWrap: "wrap" }}>
        {["All", "Available", "Checked Out", "Reserved"].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            style={{
              padding: "10px 20px",
              borderRadius: "15px",
              border: filter === status ? "2px solid #1abc9c" : "1px solid #333",
              backgroundColor: filter === status ? "#1abc9c" : "#2c2c2c",
              color: "#eee",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "0.3s"
            }}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="book-list">
        {filteredBooks.map((book, index) => (
          <div
            key={book.id}
            className="book-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <p>{book.genre} - {book.published_year}</p>
            <p>Status: {book.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import pb from "../services/pocketbase";

function Home() {
  const [totalBooks, setTotalBooks] = useState(0);
  const [availableBooks, setAvailableBooks] = useState(0);
  const [checkedOutBooks, setCheckedOutBooks] = useState(0);
  const [reservedBooks, setReservedBooks] = useState(0);

  useEffect(() => {
    const fetchStats = async () => {
      const books = await pb.collection("books").getFullList();
      setTotalBooks(books.length);
      setAvailableBooks(books.filter(b => b.status === "Available").length);
      setCheckedOutBooks(books.filter(b => b.status === "Checked Out").length);
      setReservedBooks(books.filter(b => b.status === "Reserved").length);
    };
    fetchStats();
  }, []);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>📚 Welcome to Your Library Catalog</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "30px", marginTop: "30px", flexWrap: "wrap" }}>
        <div className="stat-card">Total Books<br/><span>{totalBooks}</span></div>
        <div className="stat-card">Available<br/><span>{availableBooks}</span></div>
        <div className="stat-card">Checked Out<br/><span>{checkedOutBooks}</span></div>
        <div className="stat-card">Reserved<br/><span>{reservedBooks}</span></div>
      </div>

      <div style={{ marginTop: "40px", display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        <Link to="/books" className="btn-link">Books</Link>
        <Link to="/upload" className="btn-link">Upload Book</Link>
      </div>
    </div>
  );
}

export default Home;
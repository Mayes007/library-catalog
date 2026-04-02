import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Books from "./pages/Books";
import UploadBooks from "./pages/UploadBooks";
import pb from "./services/pocketbase";

function App() {
  const [stats, setStats] = useState({
    total: 0,
    available: 0,
    checkedOut: 0,
    reserved: 0
  });

  const fetchStats = async () => {
    const books = await pb.collection("books").getFullList();
    setStats({
      total: books.length,
      available: books.filter(b => b.status === "Available").length,
      checkedOut: books.filter(b => b.status === "Checked Out").length,
      reserved: books.filter(b => b.status === "Reserved").length
    });
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <Router>
 <nav style={{
  padding: "20px",
  display: "flex",
  gap: "15px",
  backgroundColor: "#922cba",
  justifyContent: "center"   // <-- add this
}}>
  <Link to="/" style={{ color: "#251841", textDecoration: "none" }}>Home</Link>
  <Link to="/books" style={{ color: "#251841", textDecoration: "none" }}>Books</Link>
  <Link to="/upload" style={{ color: "#251841", textDecoration: "none" }}>Upload Book</Link>
</nav>
      <Routes>
        <Route path="/" element={<Home stats={stats} />} />
        <Route path="/books" element={<Books />} />
        <Route path="/upload" element={<UploadBooks onUpload={fetchStats} />} />
      </Routes>
    </Router>
  );
}

export default App;
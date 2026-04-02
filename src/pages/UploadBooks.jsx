import React, { useState } from "react";
import pb from "../services/pocketbase";

function UploadBooks() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [status, setStatus] = useState("Available");

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!title || !author || !genre || !publishedYear) return alert("Fill all fields!");
    try {
      await pb.collection("books").create({
        title,
        author,
        genre,
        published_year: parseInt(publishedYear),
        status
      });
      alert("Book uploaded!");
      setTitle(""); setAuthor(""); setGenre(""); setPublishedYear(""); setStatus("Available");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleUpload} style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Upload a New Book</h2>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Author" value={author} onChange={e => setAuthor(e.target.value)} />
      <input placeholder="Genre" value={genre} onChange={e => setGenre(e.target.value)} />
      <input placeholder="Published Year" type="number" value={publishedYear} onChange={e => setPublishedYear(e.target.value)} />
      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option>Available</option>
        <option>Checked Out</option>
        <option>Reserved</option>
      </select>
      <button type="submit">Upload Book</button>
    </form>
  );
}

export default UploadBooks;
import React from "react";
import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";

const AddBookPage: React.FC = () => {
  const navigate = useNavigate();

  const handleAddBook = async (bookData: any) => {
    try {
      const res = await fetch("http://localhost:5000/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookData),
      });

      if (!res.ok) throw new Error("Failed to add book");
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <BookForm onSubmit={handleAddBook} submitText="Add Book" />
    </div>
  );
};

export default AddBookPage;

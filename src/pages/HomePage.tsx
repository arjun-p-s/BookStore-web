import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, Edit, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Book {
  id: string;
  name: string;
  title: string;
  author: string;
  rating: number;
  status: "To Read" | "Reading" | "Completed";
  description: string;
  image: string;
}

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get<Book[]>("http://localhost:5000/api/books");
        const mappedBooks = res.data.map((b: any) => ({
          ...b,
          id: b._id, // map _id to id
        }));
        setBooks(mappedBooks);
        console.log(mappedBooks);
      } catch (err) {
        console.error("Failed to fetch books:", err);
      }
    };
    fetchBooks();
  }, []);

  const handleEdit = (book: Book) => {
    console.log("Edit book:", book);
    // You can open modal or navigate to edit page
    navigate(`/edit-book/${book.id}`);
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`);
      setBooks(books.filter((book) => book.id !== id));
    } catch (err) {
      console.error("Failed to delete book:", err);
    }
  };

  return (
    <div>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Book Collection
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img
                src={
                  book.image ||
                  "https://i.pinimg.com/1200x/9c/05/b7/9c05b731c36ac9c7e5c5b2e66dc77cf8.jpg"
                }
                alt={book.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-bold text-gray-800">
                    {book.title}
                  </h2>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      book.status === "To Read"
                        ? "bg-green-100 text-green-800"
                        : book.status === "Reading"
                        ? "bg-red-100 text-red-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {book.status}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2 text-left">
                  by {book.author}
                </p>
                <div className="flex items-center mb-3">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1" />
                  <span className="text-sm font-semibold text-gray-700">
                    {book.rating}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {book.description}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(book)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;

import React, { useState, useEffect } from "react";

interface Book {
  title: string;
  author: string;
  status: string;
  rating: number;
  notes: string;
  image: string;
}

interface BookFormProps {
  initialData?: Book;
  onSubmit: (bookData: Book) => void;
  submitText: string;
}

const BookForm: React.FC<BookFormProps> = ({
  initialData,
  onSubmit,
  submitText,
}) => {
  const [formData, setFormData] = useState<Book>({
    title: "",
    author: "",
    status: "",
    rating: 0,
    notes: "",
    image: "",
  });

  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "rating" ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg mx-auto"
    >
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        {submitText}
      </h2>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-orange-400"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Author</label>
        <input
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-orange-400"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2"
        >
          <option value="">Select</option>
          <option value="Reading">Reading</option>
          <option value="Completed">Completed</option>
          <option value="Wishlist">Wishlist</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Rating</label>
        <input
          type="number"
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          min="0"
          max="5"
          className="w-full border border-gray-300 rounded-lg p-2"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-medium">Image URL</label>
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2"
          rows={3}
        />
      </div>

      <button
        type="submit"
        className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-all"
      >
        {submitText}
      </button>
    </form>
  );
};

export default BookForm;

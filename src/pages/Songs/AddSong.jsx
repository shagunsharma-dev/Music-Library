import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addSong } from '../../redux/slices/songSlice';
import { useNavigate } from 'react-router-dom';

const AddSong = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    singer: '',
    year: '',
    url: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addSong(formData));
    navigate('/songs');
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-8 bg-gradient-to-tr from-blue-100 to-purple-200 shadow-xl rounded-xl">
      <h2 className="text-3xl font-bold mb-6 text-center text-purple-700 drop-shadow-md">🎶 Add New Song</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {['title', 'singer', 'year', 'url'].map((field) => (
          <input
            key={field}
            type="text"
            name={field}
            value={formData[field]}
            placeholder={`Enter ${field}`}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-purple-400 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600 bg-white placeholder-purple-400"
            required
          />
        ))}
        <button
          type="submit"
          className="w-full py-2 px-4 bg-purple-600 text-white font-semibold rounded-md hover:bg-purple-700 transition duration-200"
        >
          ➕ Add Song
        </button>
      </form>
    </div>
  );
};

export default AddSong;

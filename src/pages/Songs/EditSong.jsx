import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateSong } from '../../redux/slices/songSlice';
import { useParams, useNavigate } from 'react-router-dom';

const EditSong = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const song = useSelector((state) =>
    state.songs.list.find((s) => String(s.id) === String(id))
  );

  const [form, setForm] = useState({ title: '', singer: '', year: '' });

  useEffect(() => {
    if (song) {
      setForm({ title: song.title, singer: song.singer, year: song.year });
    }
  }, [song]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateSong({ ...form, id: song.id, year: parseInt(form.year) }));
    navigate('/songs');
  };

  if (!song) return <div className="p-6 text-center text-red-600">❌ Song not found.</div>;

  return (
    <div className="p-6 max-w-xl mx-auto bg-gradient-to-tr from-purple-100 to-indigo-100 shadow-lg rounded-xl">
      <h2 className="text-3xl font-bold mb-4 text-center text-indigo-700">✏️ Edit Song</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          className="border border-indigo-400 p-2 w-full rounded-md bg-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Singer"
          className="border border-indigo-400 p-2 w-full rounded-md bg-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          value={form.singer}
          onChange={(e) => setForm({ ...form, singer: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Year"
          className="border border-indigo-400 p-2 w-full rounded-md bg-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
          required
        />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-md font-semibold hover:bg-indigo-700 transition"
        >
          💾 Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditSong;

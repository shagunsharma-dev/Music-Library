// pages/Songs/DeleteModal.jsx
import React from 'react';

export default function DeleteModal({ isOpen, onClose, onConfirm, song }) {
  if (!isOpen || !song) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-[90%] max-w-sm p-6 relative">
        <h2 className="text-xl font-semibold text-gray-800 mb-3">Delete Song</h2>
        <p className="text-sm text-gray-600 mb-6">
          Are you sure you want to delete <strong>{song.title}</strong>? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

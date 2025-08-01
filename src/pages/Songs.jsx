import React, { useState, useEffect } from 'react';

const Songs = () => {
  const [songs, setSongs] = useState([]);
  const [filters, setFilters] = useState({
    singer: '',
    alphabet: '',
    yearFrom: '',
    yearTo: '',
    search: '',
  });

  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    // Initialize with dummy songs
    const dummySongs = [
      { id: 1, title: 'Believer', singer: 'Imagine Dragons', year: 2017 },
      { id: 2, title: 'Blinding Lights', singer: 'The Weeknd', year: 2020 },
      { id: 3, title: 'Shape of You', singer: 'Ed Sheeran', year: 2017 },
      { id: 4, title: 'Senorita', singer: 'Shawn Mendes', year: 2019 },
      { id: 5, title: 'Perfect', singer: 'Ed Sheeran', year: 2017 },
      { id: 6, title: 'Bad Guy', singer: 'Billie Eilish', year: 2019 },
      { id: 7, title: 'Watermelon Sugar', singer: 'Harry Styles', year: 2020 },
      { id: 8, title: 'Levitating', singer: 'Dua Lipa', year: 2020 },
    ];
    setSongs(dummySongs);
  }, []);

  const handleDelete = (id) => {
    setSongs(songs.filter(song => song.id !== id));
    setConfirmDeleteId(null);
  };

  const handleDeleteConfirmed = () => {
    if (confirmDeleteId !== null) {
      handleDelete(confirmDeleteId);
    }
  };

  const filteredSongs = songs.filter((song) => {
    return (
      (!filters.singer || song.singer.toLowerCase().includes(filters.singer.toLowerCase())) &&
      (!filters.alphabet || song.title.toLowerCase().startsWith(filters.alphabet.toLowerCase())) &&
      (!filters.yearFrom || song.year >= parseInt(filters.yearFrom)) &&
      (!filters.yearTo || song.year <= parseInt(filters.yearTo)) &&
      (!filters.search || song.title.toLowerCase().includes(filters.search.toLowerCase()))
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4 md:p-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
          Music Library
        </h1>
        <p className="text-gray-600 text-lg">Discover and manage your favorite songs</p>
      </div>

      {/* Enhanced Filter Bar */}
      <div className="mb-10 bg-white/80 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-xl">
        <div className="flex flex-wrap gap-4 items-center justify-center lg:justify-start">
          <div className="relative group">
            <input
              type="text"
              placeholder="Search by singer..."
              className="w-40 px-4 py-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-400 focus:bg-white transition-all duration-300 placeholder-gray-500"
              onChange={(e) => setFilters({ ...filters, singer: e.target.value })}
            />
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>

          <div className="relative">
            <select
              className="w-40 px-4 py-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-400 focus:bg-white transition-all duration-300 appearance-none cursor-pointer"
              onChange={(e) => setFilters({ ...filters, alphabet: e.target.value })}
            >
              <option value="">All Letters</option>
              {[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((char) => (
                <option key={char} value={char}>{char}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="number"
              placeholder="From Year"
              className="w-32 px-4 py-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-400 focus:bg-white transition-all duration-300 placeholder-gray-500"
              onChange={(e) => setFilters({ ...filters, yearFrom: e.target.value })}
            />
            <input
              type="number"
              placeholder="To Year"
              className="w-32 px-4 py-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-400 focus:bg-white transition-all duration-300 placeholder-gray-500"
              onChange={(e) => setFilters({ ...filters, yearTo: e.target.value })}
            />
          </div>

          <div className="relative flex-1 min-w-48">
            <input
              type="text"
              placeholder="Search by title..."
              className="w-full px-4 py-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-400 focus:bg-white transition-all duration-300 placeholder-gray-500"
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <button
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
            onClick={() => alert('Navigate to add song page')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Song
          </button>
        </div>
      </div>

      {/* Enhanced Song Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredSongs.map((song, index) => (
          <div
            key={song.id}
            className="group bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Card Header with Gradient */}
            <div className="h-2 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400"></div>
            
            <div className="p-6">
              {/* Song Info */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-300 line-clamp-2">
                  {song.title}
                </h2>
                
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3a9 9 0 11-9 9 9 9 0 019-9z"/>
                    </svg>
                    <span className="text-sm font-medium">{song.singer}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm font-medium">{song.year}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  className="flex-1 bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white text-sm font-semibold py-2.5 px-3 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-1"
                  onClick={() => alert(`Playing ${song.title}`)}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  Play
                </button>
                
                <button
                  className="flex-1 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white text-sm font-semibold py-2.5 px-3 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-1"
                  onClick={() => alert(`Edit song: ${song.title}`)}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit
                </button>
                
                <button
                  className="flex-1 bg-gradient-to-r from-red-400 to-pink-500 hover:from-red-500 hover:to-pink-600 text-white text-sm font-semibold py-2.5 px-3 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-1"
                  onClick={() => setConfirmDeleteId(song.id)}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {filteredSongs.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-20">
            <div className="text-center">
              <svg className="w-24 h-24 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
              <h3 className="text-2xl font-semibold text-gray-400 mb-2">No songs found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your filters or add some new songs to your library</p>
              <button
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                onClick={() => alert('Navigate to add song page')}
              >
                Add Your First Song
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Delete Confirmation Modal */}
      {confirmDeleteId !== null && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 transform animate-pulse">
            <div className="p-8">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
                Delete Song?
              </h3>
              
              <p className="text-gray-600 text-center mb-8">
                This action cannot be undone. The song will be permanently removed from your library.
              </p>
              
              <div className="flex gap-4">
                <button
                  onClick={() => setConfirmDeleteId(null)}
                  className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteConfirmed}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Songs;
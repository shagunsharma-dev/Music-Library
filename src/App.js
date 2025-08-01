// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SignUp from './pages/Auth/SignUp';
import Login from './pages/Auth/Login';
import Songs from './pages/Songs';
import AddSong from './pages/Songs/AddSong';
import EditSong from './pages/Songs/EditSong';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/songs"
            element={
              <ProtectedRoute>
                <Songs />
              </ProtectedRoute>
            }
          />
          <Route
            path="/songs/add"
            element={
              <ProtectedRoute>
                <AddSong />
              </ProtectedRoute>
            }
          />
          <Route
            path="/songs/edit/:id"
            element={
              <ProtectedRoute>
                <EditSong />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

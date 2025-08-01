import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignUp = (e) => {
    e.preventDefault();
    localStorage.setItem('registeredUser', JSON.stringify({ email, password }));
    navigate('/login');
  };

  const styles = {
    container: {
      maxWidth: '400px',
      margin: '80px auto',
      padding: '2rem',
      borderRadius: '16px',
      background: 'linear-gradient(135deg, #f0f4ff, #e4ecff)',
      boxShadow: '0 12px 30px rgba(0, 0, 0, 0.15)',
      fontFamily: 'Segoe UI, sans-serif',
    },
    heading: {
      textAlign: 'center',
      marginBottom: '1.5rem',
      fontSize: '28px',
      fontWeight: '600',
      color: '#2c3e50',
    },
    input: {
      width: '100%',
      padding: '0.9rem',
      marginBottom: '1.2rem',
      border: '1px solid #b0c4de',
      borderRadius: '10px',
      fontSize: '1rem',
      backgroundColor: '#f9fbff',
      boxShadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.05)',
      outline: 'none',
      transition: 'border-color 0.3s',
    },
    button: {
      width: '100%',
      padding: '0.9rem',
      background: 'linear-gradient(to right, #4facfe, #00f2fe)',
      color: '#fff',
      fontSize: '1rem',
      border: 'none',
      borderRadius: '10px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'opacity 0.3s ease',
    },
  };

  return (
    <form onSubmit={handleSignUp} style={styles.container}>
      <h2 style={styles.heading}>Sign Up</h2>
      <input
        type="email"
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
        style={styles.input}
      />
      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
        style={styles.input}
      />
      <button
        type="submit"
        style={styles.button}
        onMouseOver={(e) => (e.target.style.opacity = '0.85')}
        onMouseOut={(e) => (e.target.style.opacity = '1')}
      >
        Sign Up
      </button>
    </form>
  );
};

export default SignUp;

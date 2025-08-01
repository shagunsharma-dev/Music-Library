 import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav>
    <Link to="/login">Login</Link> | <Link to="/signup">Sign Up</Link>
  </nav>
);

export default Navbar;

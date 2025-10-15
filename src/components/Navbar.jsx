import { Link } from 'react-router-dom';
function Navbar() {
    return (
        <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to = "/projects">Progetti</Link></li>
                <li><Link to = "/about">About</Link></li>
                <li><Link to = "/contacts">Contatti</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;

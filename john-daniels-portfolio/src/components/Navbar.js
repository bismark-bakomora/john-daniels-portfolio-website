import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
    const { pathname} = useLocation();
    const linkClass = (path) =>
        `px-3 py-2 hover:text-tealhighlight ${
            pathname === path ? 'text-gold font-bold' : ''
        }`;
    
    return (
        <nav className="flex justify-between items-center p-4 bg-navy shadow-md sticky top-0 z-50">
            <Link to="/" className="text-gold font-extrabold text-xl">
                FilmDirector <span className="text-readaccent">&</span>Photographer
            </Link>
            <div className="space-x-4">
                <Link className={linkClass('/')} to="/">Home</Link>
                <Link className={linkClass('/gallery')} to="/gallery">Gallery</Link>
                <Link className={linkClass('/about')} to="/about">About</Link>
                <Link className={linkClass('/contact')} to="'contact">Contact</Link>
            </div>
        </nav>
    );
}
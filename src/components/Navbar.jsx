import { Link, useLocation } from "react-router-dom";
import { smoothScrollTo } from "../utils/scrollUtils";

const Navbar = () => {
    const location = useLocation();

    const getLinkClass = (path) => {
        return location.pathname === path ? 'nav-link active' : 'nav-link';
    };

    const handleAboutClick = (e) => {
        if (location.pathname === '/') {
            smoothScrollTo(e, '#about');
        }
    };
    
    const handleContactClick = (e) => {
        if (location.pathname === '/') {
            smoothScrollTo(e, '#contact');
        }
    };

    return (
        <header>
            <nav className="container navbar">
                <ul>
                    <li><Link to="/" className={getLinkClass('/')}>Home</Link></li>
                    <li>
                        {/* Always links to the home page's #about section */}
                        <a 
                            href="/#about" 
                            onClick={handleAboutClick} 
                            className={location.pathname === '/' ? getLinkClass('/') : 'nav-link'}
                        >
                            About
                        </a>
                    </li>
                    <li><Link to="/projects" className={getLinkClass('/projects')}>Projects</Link></li>
                    <li>
                         {/* Always links to the home page's #contact section */}
                        <a 
                            href="/#contact" 
                            onClick={handleContactClick} 
                            className={'nav-link'}
                        >
                            Contact
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Navbar;
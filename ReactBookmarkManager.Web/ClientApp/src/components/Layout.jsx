import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const Layout = ({ children }) => {
    const { user } = useAuth();
    const isLoggedIn = Boolean(user);

    const getLinks = () => {
        if (isLoggedIn) {
            return <>
                <li className="nav-item"><Link to="/my-bookmarks" className='nav-link text-light'>My Bookmarks</Link></li>
                <li className="nav-item"><Link to="/add-bookmark" className='nav-link text-light'>Add Bookmark</Link></li>
                <li className="nav-item"><Link to="/logout" className='nav-link text-light'>Logout</Link></li>
            </>
        }

        else {
            return <>
                <li className="nav-item"><Link to="/signup" className='nav-link text-light'>Signup</Link></li>
                <li className="nav-item"><Link to="/login" className='nav-link text-light'>Login</Link></li>
            </>
        }
    }

    return (
        <div>
            <header>
                <nav className="navbar navbar-expand-sm navbar-dark fixed-top bg-dark border-bottom box-shadow">
                    <div className="container">
                        <Link to='/' className="navbar-brand">ReactBookmarkManager</Link>
                        <button className="navbar-toggler" type="button" data-toggle="collapse"
                            data-target=".navbar-collapse" aria-controls="navbarSupportedContent"
                            aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="navbar-collapse collapse d-sm-inline-flex justify-content-between">
                            <ul className="navbar-nav flex-grow-1">
                                {getLinks()}
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>
            <div className="container mt-5">
                {children}
            </div>
        </div>
    )
}

export default Layout;
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext";
import axios from "axios";
import BookmarkRow from '../Components/BookmarkRow';

const MyBookmarks = () => {
    const [bookmarks, setBookmarks] = useState([]);
    const { user } = useAuth();

    const getBookmarks = async () => {
        const { data } = await axios.get(`/api/bookmarks/getuserbookmarks?userId=${user.id}`);
        setBookmarks(data);
    };

    useEffect(() => {
        getBookmarks();
    }, []);
  
    return (
        <div className="container" style={{ marginTop: 80 }}>
            <main role="main" className="pb-3">
                <div style={{ marginTop: 20 }}>
                    <div className="row">
                        <div className="col-md-12">
                            <h1>Welcome back {user.firstName} {user.lastName}!</h1>
                            <Link to="/add-bookmark" className="btn btn-primary">Add Bookmark</Link>
                        </div>
                    </div>
                    <div className="row" style={{ marginTop: 20 }}>
                        <table className="table table-hover table-striped table-bordered">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Url</th>
                                    <th>Edit/Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookmarks.map(b => <BookmarkRow
                                    key={b.id}
                                    bookmark={b}
                                    getBookmarks={getBookmarks} />)}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default MyBookmarks;

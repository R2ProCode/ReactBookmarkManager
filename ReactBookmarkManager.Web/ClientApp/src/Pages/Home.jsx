import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
    const [topBookmarks, setTopBookmarks] = useState([]);

    useEffect(() => {
        const getTopBookmarks = async () => {
            const { data } = await axios.get('/api/bookmarks/gettopfive');
            setTopBookmarks(data);
        };
        getTopBookmarks();
    }, []);

    return (
        <main role="main" className="pb-3 pt-4">
            <div>
                <h1>Welcome to the React Bookmark Application.</h1>
                <h3>Top 5 most bookmarked links</h3>
                <table className="table table-hover table-striped table-bordered">
                    <thead>
                        <tr>
                            <th>Url</th>
                            <th>Count</th>
                        </tr>
                    </thead>
                    <tbody>
                        {topBookmarks.map(b => (
                            <tr key={b.url}>
                                <td><Link to={b.url} target="_blank" rel="noreferrer">{b.url}</Link></td>
                                <td>{b.count}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </main>
    );
};

export default Home;

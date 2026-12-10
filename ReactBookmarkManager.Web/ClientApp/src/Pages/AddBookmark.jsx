import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import axios from "axios";

const AddBookmark = () => {
    const [title, setTitle] = useState("");
    const [url, setUrl] = useState("");
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post("/api/bookmarks/add", { title, url, userId: user.id });
        navigate("/my-bookmarks");
    };

    return (
        <div className="row" style={{ minHeight: "80vh", display: "flex", alignItems: "center" }}>
            <div className="col-md-6 offset-md-3 bg-light p-4 rounded shadow">
                <h3>Add Bookmark</h3>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="title" placeholder="Title" className="form-control" value={title} onChange={e => setTitle(e.target.value)} required />
                    <br />
                    <input type="url" name="url" placeholder="Url" className="form-control" value={url} onChange={e => setUrl(e.target.value)} required />
                    <br />
                    <button type="submit" className="btn btn-primary">Add</button>
                </form>
            </div>
        </div>
    );
};

export default AddBookmark;

import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const BookmarkRow = ({ bookmark, getBookmarks }) => {

    const [editMode, setEditMode] = useState(false);
    const [title, setTitle] = useState(bookmark.title);

    const onEditClick = () => {
        setEditMode(true);
    };

    const onCancelClick = () => {
        setTitle(bookmark.title);
        setEditMode(false);
    };

    const onUpdateClick = async () => {
        await axios.post("/api/bookmarks/update", { ...bookmark, title });
        setEditMode(false);
        getBookmarks();
    };

    const onDeleteClick = async () => {
        await axios.post("/api/bookmarks/delete", bookmark);
        getBookmarks();
    };

    return (
        <tr>
            <td>
                {editMode ? (
                    <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} />) : (
                    bookmark.title
                )}
            </td>
            <td>
                <Link to={bookmark.url} target="_blank" rel="noreferrer">{bookmark.url}</Link>
            </td>
            <td>
                {editMode ? (
                    <>
                        <button onClick={onUpdateClick} className="btn btn-warning">Update</button>
                        <button onClick={onCancelClick} className="btn btn-secondary ms-2">Cancel</button>
                    </>
                ) : (
                    <button onClick={onEditClick} className="btn btn-success">Edit Title</button>
                )}
                <button onClick={onDeleteClick} className="btn btn-danger ms-2">Delete</button>
            </td>
        </tr>
    );
}

export default BookmarkRow;
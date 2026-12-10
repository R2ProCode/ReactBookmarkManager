import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Pages/Home';
import Signup from './Pages/Signup';
import Login from './Pages/Login';
import MyBookmarks from './Pages/MyBookmarks';
import AddBookmark from './Pages/AddBookmark';
import Logout from './Pages/Logout';
import AuthProvider from './AuthContext';

const App = () => {
    return (
        <AuthProvider>
            <Layout>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/signup' element={<Signup />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='/my-bookmarks' element={<MyBookmarks />} />
                    <Route path='/add-bookmark' element={<AddBookmark />} />
                    <Route path='/logout' element={<Logout />} />
                </Routes>
            </Layout>
        </AuthProvider>
    );
}

export default App;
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
import Authorize from './components/Authorize';

const App = () => {
    return (
        <AuthProvider>
            <Layout>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/signup' element={<Signup />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='/my-bookmarks' element={<Authorize> <MyBookmarks /> </Authorize>} />
                    <Route path='/add-bookmark' element={<Authorize><AddBookmark /></Authorize>} />
                    <Route path='/logout' element={<Authorize><Logout /></Authorize>} />
                </Routes>
            </Layout>
        </AuthProvider>
    );
}

export default App;

import './App.css';
import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Product from './Product.js';
import DetailPage from './DetailPage.js';
import Header from './Header.js';
import Main from './Main.js';
import Footer from './Footer.js';

import Rendering from "./Rendering.js";
import State from "./State.js";
import Popup from "./Popup.js";
import Register from "./Register.js";
import Profiler from "./Profile.js";
import UseEffect from './UseEffect.js';
import Dashboard from './Dashboard.js';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Product />} />
                <Route path='/home' element={<Footer />} />
                <Route path='/detail-page' element={<DetailPage />} />
                <Route path='/render' element={<Rendering />} />
                <Route path='/state' element={<State />} />
                <Route path='/pop' element={<Popup />} />
                <Route path='/register' element={<Register />} />
                <Route path='/profile' element={<Profiler />} />
                <Route path='/effect' element={<UseEffect />} />
                <Route path='/students' element={<Dashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;


import React from "react";
import Header from './Header.js';
import Main from './Main.js';
import Footer from './Footer.js';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Product from './Product.js';
import DetailPage from './DetailPage.js';
import Rendering from "./Rendering.js";
import State from "./State.js";
import Popup from "./Popup.js";

function App() {
    return (
        <BrowserRouter>
            {/* <div>
                <Header /> */}

            <Routes>
                <Route path='/' element={<Product />} />
                <Route path='/home' element={<Footer />} />
                <Route path='/detail-page' element={<DetailPage />} />
                <Route path='/render' element={<Rendering />} />
                <Route path='/state' element={<State />} />
                <Route path='/pop' element={<Popup />} />


            </Routes>

            {/* <Footer />
            </div> */}
        </BrowserRouter>
    );
}

export default App;

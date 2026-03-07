import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import { Layout } from "./Layout";
import { RestaurantsList } from "./RestaurantsList";
import { MainPage } from "./MainPage";
import { Restaurant } from "./Restaurant";
import { Menu } from "./Menu";
import { Reviews } from "./Reviews";
import {ThemeLayout} from "./ThemeContext";

function App() {
    return (
        <ThemeLayout>
            <BrowserRouter>
                <Routes>
                    <Route index element={<MainPage />} />
                    <Route path='/restaurants' element={<Layout />}>
                        <Route index element={<RestaurantsList />} />
                        <Route path=":id" element={<Restaurant />}>
                            <Route path="menu" element={<Menu />} />
                            <Route path="reviews" element={<Reviews />} />
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </ThemeLayout>
    );
}

export default App;
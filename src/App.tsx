import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import { RestaurantsLayout } from "./Layouts/RestaurantsLayout/RestaurantsLayout";
import { RestaurantsListPage } from "./Pages/RestaurantsListPage/RestaurantsListPage";
import { MainPage } from "./Pages/MainPage/MainPage";
import { Restaurant } from "./Components/Restaurant/Restaurant";
import { MenuPage } from "./Pages/MenuPage/MenuPage";
import { ReviewsPage } from "./Pages/ReviewsPage/ReviewsPage";
import {ThemeLayout} from "./Layouts/ThemeContext/ThemeContext";

function App() {
    return (
        <ThemeLayout>
            <BrowserRouter>
                <Routes>
                    <Route index element={<MainPage />} />
                    <Route path='/restaurants' element={<RestaurantsLayout />}>
                        <Route index element={<RestaurantsListPage />} />
                        <Route path=":id" element={<Restaurant />}>
                            <Route path="menu" element={<MenuPage />} />
                            <Route path="reviews" element={<ReviewsPage />} />
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </ThemeLayout>
    );
}

export default App;
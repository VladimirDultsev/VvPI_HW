import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { IRestaurant } from "./types";
import { restaurants as restaurantsData } from "./restaurants";

export function Layout() {
    const [restaurants, setRestaurants] = useState<IRestaurant[] | null>([]);
    const [selectedRestaurant, setSelectedRestaurant] = useState<IRestaurant | null>(null);

    useEffect(() => {
        setRestaurants(restaurantsData);
    }, []);

    return (
        <Outlet context={{
            restaurants,
            selectedRestaurant,
            setSelectedRestaurant
        }}/>
    );
}
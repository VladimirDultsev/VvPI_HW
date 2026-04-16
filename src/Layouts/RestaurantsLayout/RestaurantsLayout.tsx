import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { IRestaurant } from "../../Types/types";
import { restaurants as restaurants } from "../../Mocks/restaurants";

export function RestaurantsLayout() {
    const [selectedRestaurant, setSelectedRestaurant] = useState<IRestaurant | null>(null);

    return (
        <Outlet context={{
            restaurants,
            selectedRestaurant,
            setSelectedRestaurant
        }}/>
    );
}
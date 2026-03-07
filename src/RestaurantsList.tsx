import React from "react";
import { useOutletContext, Link } from "react-router-dom";
import { IRestaurant } from "./types";
import { RestaurantPreview } from "./restaurantPreview";

interface OutletContextType {
    restaurants: IRestaurant[] | null;
    selectedRestaurant: IRestaurant | null;
    setSelectedRestaurant: (restaurant: IRestaurant | null) => void;
}

export function RestaurantsList() {
    const { restaurants, setSelectedRestaurant } = useOutletContext<OutletContextType>();

    return (
        <div className="RestaurantsListContainer">
            {restaurants && restaurants.map((restaurant) => (
                <div key={restaurant.id} id={restaurant.id}>
                    <RestaurantPreview
                        restaurant={restaurant}
                        onSelect={() => setSelectedRestaurant(restaurant)}
                    />
                </div>
            ))}
            <Link to={'/'} className="goToMain">На главную</Link>
        </div>
    );
}
import React from "react";
import { useParams, Link, Outlet, useOutletContext } from "react-router-dom";
import { IRestaurant } from "../../Types/types";

interface OutletContextType {
    restaurants: IRestaurant[] | null;
    selectedRestaurant: IRestaurant | null;
    setSelectedRestaurant: (restaurant: IRestaurant | null) => void;
}

export function Restaurant() {
    const { id } = useParams();
    const { restaurants, selectedRestaurant} = useOutletContext<OutletContextType>();

    const restaurant = selectedRestaurant || restaurants?.find(r => r.id === id);

    if (!restaurant) {
        return <div>Ресторан не найден</div>;
    }

    return (
        <div>
            <h1>{restaurant.name}</h1>
            <div>
                <Link to={`/restaurants/${restaurant.id}/menu`} className="MenuLink">
                    Меню
                </Link>
            </div>
            <div>
                <Link to={`/restaurants/${restaurant.id}/reviews`} className="ReviewsLink">
                    Отзывы
                </Link>
            </div>
            <div>
                <Link to={`/restaurants/`} className="goToRestaurantsLink">
                    Вернуться к ресторанам
                </Link>
            </div>
            <Outlet context={{ restaurant }} />
        </div>
    );
}
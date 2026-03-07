import React from 'react';
import {IRestaurant} from './types'
import {Link} from "react-router-dom"

interface RestaurantProps{
    restaurant: IRestaurant | null;
    onSelect?: () => void;
}

export function RestaurantPreview({restaurant, onSelect}: RestaurantProps) {

    const handleClick = () => {
        if (onSelect) {
            onSelect();
        }
    };

    return(
        restaurant &&
        <div className={"restaurantContainer"}>
            <h3 className={"restaurantName"}>{restaurant.name}</h3>
            <Link
                to={`/restaurants/${restaurant.id}`}
                className={"selectLink"}
                onClick={handleClick}
                state={{restaurant}}>
                Выбрать
            </Link>
        </div>
    )
}
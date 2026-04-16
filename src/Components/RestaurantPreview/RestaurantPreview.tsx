import React from 'react';
import {IRestaurant} from '../../Types/types'
import {Link} from "react-router-dom"
import styles from "./RestaurantPreview.module.css"

interface RestaurantProps{
    restaurant: IRestaurant | null;
    onSelect?: () => void;
}

export function RestaurantPreview({restaurant, onSelect}: RestaurantProps) {

    const handleClick = () => {
        onSelect?.()
    };

    return(
        restaurant !== null?
        <div className={styles.restaurantContainer}>
            <h3 className={styles.restaurantName}>{restaurant.name}</h3>
            <Link
                to={`/restaurants/${restaurant.id}`}
                className={"selectLink"}
                onClick={handleClick}
                state={{restaurant}}>
                Выбрать
            </Link>
        </div> : null
    )
}
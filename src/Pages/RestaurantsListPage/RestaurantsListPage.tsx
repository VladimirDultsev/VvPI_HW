import React from "react";
import { useOutletContext, Link } from "react-router-dom";
import { IRestaurant } from "../../Types/types";
import { RestaurantPreview } from "../../Components/RestaurantPreview/RestaurantPreview";
import styles from "./RestaurantsListPage.module.css"

interface OutletContextType {
    restaurants: IRestaurant[] | null;
    selectedRestaurant: IRestaurant | null;
    setSelectedRestaurant: (restaurant: IRestaurant | null) => void;
}

export function RestaurantsListPage() {
    const { restaurants, setSelectedRestaurant } = useOutletContext<OutletContextType>();

    return (
        <div className={styles.RestaurantsListContainer}>
            {restaurants && restaurants.map((restaurant) => (
                <div key={restaurant.id} id={restaurant.id}>
                    <RestaurantPreview
                        restaurant={restaurant}
                        onSelect={() => setSelectedRestaurant(restaurant)}
                    />
                </div>
            ))}
            <Link to={'/'} className={styles.goToMain}>На главную</Link>
        </div>
    );
}
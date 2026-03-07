import React from "react";
import { useOutletContext, useParams, Link } from "react-router-dom";
import { IRestaurant } from "./types";
import { Review } from "./Review";

export function Reviews() {
    const { id } = useParams();
    const { restaurant } = useOutletContext<{ restaurant: IRestaurant }>();

    const reviews = restaurant?.reviews;

    if (!reviews || reviews.length === 0) {
        return (
            <div className="reviewsNotFoundContainer">
                <h2>К сожалению, на этот ресторан пока нет отзывов</h2>
                <Link to={`/restaurants/${id}/`} className="goToRestaurant">Вернуться к ресторану</Link>
            </div>
        );
    }

    return (
        <div className="reviewsContainer">
            <h2>Отзывы</h2>
            <div className="reviews">
                {reviews.map((review) => (
                    <Review key={review.id} review={review} />
                ))}
            </div>
            <Link to={`/restaurants/${id}/`} className="goToRestaurant">Вернуться к ресторану</Link>
        </div>
    );
}
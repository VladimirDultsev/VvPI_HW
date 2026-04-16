import React from "react";
import { useOutletContext, useParams, Link } from "react-router-dom";
import { IRestaurant } from "../../Types/types";
import { Review } from "../../Components/Review/Review";
import styles from "./ReviewsPage.module.css";

export function ReviewsPage() {
    const { id } = useParams();
    const { restaurant } = useOutletContext<{ restaurant: IRestaurant }>();

    const reviews = restaurant?.reviews;

    if (!reviews || reviews.length === 0) {
        return (
            <div className={styles.reviewsNotFoundContainer}>
                <h2>К сожалению, на этот ресторан пока нет отзывов</h2>
                <Link to={`/restaurants/${id}/`} className={styles.goToRestaurant}>Вернуться к ресторану</Link>
            </div>
        );
    }

    return (
        <div className={styles.reviewsContainer}>
            <h2>Отзывы</h2>
            <div className={styles.reviews}>
                {reviews.map((review) => (
                    <Review key={review.id} review={review} />
                ))}
            </div>
            <Link to={`/restaurants/${id}/`} className={styles.goToRestaurant}>Вернуться к ресторану</Link>
        </div>
    );
}
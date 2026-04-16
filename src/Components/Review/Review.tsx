import React from "react"
import{IReview} from "../../Types/types";
import styles from "./Review.module.css"

interface ReviewProps {
    review: IReview;
}

export function Review({review}: ReviewProps) {
    return(
        <div className={styles.reviewContainer}>
            <h3>{review.user} пишет:</h3>
            <p>{review.text}</p>
            <h3>Оценка: {review.rating}/5</h3>
        </div>
    )
}
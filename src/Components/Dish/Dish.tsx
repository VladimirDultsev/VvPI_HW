import React, {useState, Dispatch} from "react";
import {IDish} from "../../Types/types";
import {IAction, IState, type} from "../../Types/types";
import styles from "./Dish.module.css"

interface DishProps {
    dish: IDish,
    dispatch: Dispatch<IAction>,
}

export function Dish({dish, dispatch}: DishProps) {
    const [count, setCount] = useState(0);
    const handlePlus = () => {
        if(count < 5){
            setCount(count + 1);
            dispatch({type: type.plus, price: dish.price});
        }
    }
    const handleMinus = () => {
        if(count > 0){
            setCount(count - 1);
            dispatch({type: type.minus, price: dish.price});
        }
    }

    return(
        <div className={styles.dish}>
            <h3>{dish.name}</h3>
            <p>Цена: {dish.price} Р</p>
            <p>Ингредиенты: {dish.ingredients.join(', ')}</p>
            <div className={styles.plusMinusContainer}>
                <button onClick={handleMinus}>-</button>
                <p>{count}</p>
                <button onClick={handlePlus}>+</button>
            </div>
        </div>
    )
}

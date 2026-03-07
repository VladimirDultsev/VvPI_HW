import React, {useState, Dispatch} from "react";
import {IDish} from "./types";
import {IAction, IState, type} from "./types";

interface DishProps {
    dish: IDish,
    dispatch: Dispatch<IAction>,
}

export function Dish({dish, dispatch}: DishProps) {
    const [cnt, setCnt] = useState(0);
    const handlePlus = ()=>{
        if(cnt < 5){
            setCnt(cnt + 1);
            dispatch({type: type.plus, price: dish.price});
        }
    }
    const handleMinus = ()=>{
        if(cnt > 0){
            setCnt(cnt - 1);
            dispatch({type: type.minus, price: dish.price});
        }
    }

    return(
        <div className="dish">
            <h3>{dish.name}</h3>
            <p>Цена: {dish.price} Р</p>
            <p>Ингредиенты: {dish.ingredients.join(', ')}</p>
            <div className="plusMinusContainer">
                <button onClick={handleMinus}>-</button>
                <p>{cnt}</p>
                <button onClick={handlePlus}>+</button>
            </div>
        </div>
    )
}

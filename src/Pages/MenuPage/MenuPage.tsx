import React, {useEffect, useReducer, useState} from "react";
import { useOutletContext, useParams, Link } from "react-router-dom";
import { Dish } from "../../Components/Dish/Dish";
import {IAction, IState, type, IRestaurant} from "../../Types/types";
import styles from "./MenuPage.module.css";

function reducer(state: IState, action: IAction){
    switch (action.type) {
        case type.plus:
            return {
                currentPrice: state.currentPrice + action.price,
            }
        case type.minus:
            return {
                currentPrice: state.currentPrice - action.price,
            }
        default: throw new Error("Неизвестный тип action");
    }
}

export function MenuPage() {
    const { id } = useParams();
    const { restaurant } = useOutletContext<{ restaurant: IRestaurant }>();
    const [state, dispatch] = useReducer(reducer, {currentPrice: 0})

    if (!restaurant?.menu || restaurant?.menu.length === 0) {
        return (
            <div className={styles.menuNotFoundContainer}>
                <h1>Меню пока пусто</h1>
                <Link to={`/restaurants/${id}/`}>Вернуться к ресторану</Link>
            </div>
        );
    }

    return (
        <div className={styles.menuContainer}>
            <h2>Меню</h2>
            <div className={styles.dishes}>
                {restaurant?.menu.map((dish) => (
                    <Dish key={dish.id} dish={dish} dispatch={dispatch}/>
                ))}
            </div>
            <h3>Цена текущей корзины: {state.currentPrice} Р</h3>
            <Link to={`/restaurants/${id}/`} className={styles.goToRestaurant}>Вернуться к ресторану</Link>
        </div>
    );
}
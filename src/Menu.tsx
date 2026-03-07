import React, {useEffect, useReducer, useState} from "react";
import { useOutletContext, useParams, Link } from "react-router-dom";
import { Dish } from "./Dish";
import {IAction, IState, type, IRestaurant} from "./types";

function reducer(state: IState, action: IAction){
    switch (action.type) {
        case type.plus:
            return {
                currPrice: state.currPrice + action.price,
            }
        case type.minus:
            return {
                currPrice: state.currPrice - action.price,
            }
        default: throw new Error();
    }
}

export function Menu() {
    const { id } = useParams();
    const { restaurant } = useOutletContext<{ restaurant: IRestaurant }>();
    const [state, dispatch] = useReducer(reducer, {currPrice: 0})

    if (!restaurant?.menu || restaurant?.menu.length === 0) {
        return (
            <div className="menuNotFoundContainer">
                <h1>Меню пока пусто</h1>
                <Link to={`/restaurants/${id}/`}>Вернуться к ресторану</Link>
            </div>
        );
    }

    return (
        <div className="menuContainer">
            <h2>Меню</h2>
            <div className="dishes">
                {restaurant?.menu.map((dish) => (
                    <Dish key={dish.id} dish={dish} dispatch={dispatch}/>
                ))}
            </div>
            <h3>Цена текущей корзины: {state.currPrice} Р</h3>
            <Link to={`/restaurants/${id}/`} className="goToRestaurant">Вернуться к ресторану</Link>
        </div>
    );
}
import React, {useContext} from "react"
import {Link} from "react-router-dom"
import {ThemeContext, } from "../../Layouts/ThemeContext/ThemeContext";
import styles from "./MainPage.module.css"

export function MainPage() {
    const { theme, changeTheme } = useContext(ThemeContext);
    return (
        <div className={styles.MainPage}>
            <h2 className={styles.MainPageTitle}>Агрегатор поиска ресторанов</h2>
            <p className={styles.description}>Изучите меню, отзывы, цены и подберите лучший ресторан под ваш вкус</p>
            <button
                onClick={changeTheme}
                className={styles.themeChangeButton}>
                {theme === 'light' ? 'Темная тема' : 'Светлая тема'}
            </button>
            <Link to={'/restaurants'} className={styles.RestaurantsButton}>Перейти к ресторанам</Link>
        </div>
    )
}

import { useTranslation } from "react-i18next"
import github from "./../img/github.svg"
import { useLayoutEffect, useState } from "react";
import s from "./../scss/Navbar.module.scss"
import { useTheme } from "../hooks/use-theme";

const Navbar = () => {
    const { theme, setTheme } = useTheme();
    const { i18n, t } = useTranslation();
    const [language, setLanguage] = useState(i18n.language);
    const changeLanguage = () => {
        let currentLang = language === "ru"
            ? "en"
            : language === "en"
                ? "jp"
                // перевод на японский в будущем
                : "ru";
        setLanguage(currentLang);
        i18n.changeLanguage(currentLang);
    }

    const handlerLightTheme = () => {
        setTheme('light')
    }

    const handlerDarkTheme = () => {
        setTheme('dark')
    }

    return (
        <div className={s.header}>
            <div className="container">
                <div className={s.header__nav}>
                    <div className={s.header__nav_logo}>
                        <h2 className={s.header__nav_logo_h}>
                            <span className={s.header__nav_logo_span}>Pak</span>FoOx1t
                        </h2>
                    </div>
                    <ul className={s.header__nav_list}>
                        <li className={s.header__nav_list_item}>
                            <a href="#about" className={s.header__nav_list_item_link}>
                                {t("aboutme")}
                            </a>
                        </li>
                        <li className={s.header__nav_list_item}>
                            <a href="#skills" className={s.header__nav_list_item_link}>
                                {t("skills")}
                            </a>
                        </li>
                        <li className={s.header__nav_list_item}>
                            <a href="#project" className={s.header__nav_list_item_link}>
                                {t("project")}
                            </a>
                        </li>
                    </ul>
                    <li className={s.header__nav_social}>
                        <ul className={s.header__nav_social_media}>
                            <a href="" className={s.header__nav_social_media_link}>
                                <img src={github} alt=""  className={s.header__nav_social_media_link_img} />
                                <a href='https://github.com/FoOx1t' className={s.header__nav_social_media_link_item}>
                                    Github
                                </a>
                            </a>
                        </ul>
                    </li>
                    <form className={s.header__nav_lang}>
                        <button className={s.header__nav_lang_btn} type='button' onClick={() => changeLanguage()}>
                            {language}
                        </button>
                    </form>
                    {/* <form action="" className={s.header__nav_theme}>
                          <button  className={s.header__nav_theme_btn} type="button" onClick={() => handlerDarkTheme()}>
                            {t("themeDark")}
                        </button>
                        <button className={s.header__nav_theme_btn} type="button" onClick={() => handlerLightTheme()}>
                            {t("themeLight")}
                        </button>
                    </form> */}
                </div>
            </div>
        </div>
    )
}

export default Navbar
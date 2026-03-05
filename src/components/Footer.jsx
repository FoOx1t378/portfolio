import React from 'react'
import telegram from "./../img/telegram.png"
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const { t } = useTranslation();

    return (
        <>
            <div className="footer" >
                <div className="container">
                    <div className="footer__nav">
                        <h3 className="footer__nav_title">
                           {t("contact")} <span className="footer__nav_title_span">{ `()`}</span>
                        </h3>
                        <li className="footer__nav_contact">
                            <ul className="footer__nav_contact_item">
                                <p href="mailto:pakfokushiofficial@gmail.com" className="footer__nav_contact_item_a">
                                    pakfokushiofficial@gmail.com
                                </p>
                            </ul>
                        </li>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer
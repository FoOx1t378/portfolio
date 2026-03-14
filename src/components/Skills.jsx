import React from 'react'
import { useTranslation } from 'react-i18next'


const Skills = ({ items }) => {
    const { t } = useTranslation();
    
    return (
        <div className="skills" id='skills'>
            <div className="container">
                <div className="skills__info">
                    <h3 className="skills__info_title">
                        {t("skills")} <span className="skills__info_title_span">{ `()` }</span>
                    </h3>
                    <ul className="skills__info_lang">
                        {
                            items?.map((item) => (
                                <li className="skills__info_lang_item" key={item.id}>
                                    <img src={item.img} alt="" />
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Skills
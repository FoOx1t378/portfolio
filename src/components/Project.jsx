import React from 'react'
import github_finder from "./../img/github_finder.png"
import tap_icon from "./../img/tap_icon.svg"
import { useTranslation } from 'react-i18next';

const Project = () => {
    const { t } = useTranslation();
    
    return (
        <div className="project" id='project'>
            <div className="container">
                <div className="project__info">
                    <h3 className="project__info_title" >
                         {t("project")} <span className="project__info_title_span"> {`()`}</span>
                    </h3>
                    <div className="project__info_repos">
                        <a href='https://github.com/FoOx1t378/github-finder.git' className="project__info_repos_item">
                            {/* <img src={github_finder} alt="" className="project__info_repos_item_img" /> */}
                            <span className='project__info_repos_item_span'>gitHub finder</span>
                            <span className="project__info_repos_item_icon" >
                                <img src={ tap_icon } alt=""/> 
                            </span>
                           
                        
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Project
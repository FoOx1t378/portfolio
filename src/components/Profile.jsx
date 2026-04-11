import React from 'react'
import photo from "./../img/profile.png"
import react_icon from "./../img/react.svg"
import fragment_icon from "./../img/fragment.svg"
import { useTranslation } from 'react-i18next'

const Profile = () => {
  const { t } = useTranslation();
  return (
    <>
      <div className="profile">
        <div className="container">
          <div className="profile__wrap">
            <div className="profile__info_right">
              <h3 className="profile__info_right_title">
                {t("hello")}
              </h3>
              <div className="profile__info_right_desc">
                <p className="profile__info_right_desc_name">
                  {/* <span className="profile__info_right_desc_name_span">{"#inculde "}</span> */}
                  {t("name")}
                </p>
                <p className="profile__info_right_desc_p">
                  {t("job")}
                </p>
                <div className="profile__info_right_desc_exp">
                  <span className='profile__info_right_desc_exp_time_span'> 0 </span>
                  <p className="profile__info_right_desc_exp_time">
                    {t("exp")}
                  </p>
                  <span className='profile__info_right_desc_exp_project_span'> 1 </span>
                  <p className="profile__info_right_desc_exp_project">
                    {t("projectMade")}
                  </p>
                </div>
              </div>
            </div>
            <div className="profile__info_left">
              <div className="profile__info_left_dot"></div>
              <div className="profile__info_left_dot_second"></div>
              <div className="profile__info_left_dot_third"></div>
              <div className="profile__info_left_react">
                <img src={react_icon} alt="" />

              </div>
              <div className="profile__info_left_img">
                <img src={photo} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="about" id="about">
        <div className="container">
          <div className="about__info">
            <div className="about__info_right"> 
              <h3 className="about__info_right_title">
                {t("aboutme")} <span className='about__info_right_title_span'> {" () "} </span>
              </h3>
              <p className="about__info_right_p">
                {t("desc")}
              </p>
            </div>
            <div className="about__info_left">
              <div className="about__info_left_desc">
                <div className="about__info_left_desc_text">
                  <h3 className="about__info_left_desc_text_title">
                  {t("job")}
                </h3>
                <a href="#project" className="about__info_left_desc_text_p">
                  {t("project")}
                </a>
                </div>
                 <div className="about__info_left_desc_img">
                <img src={ fragment_icon } alt="" />
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Profile
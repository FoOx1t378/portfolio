import React from 'react'
import Navbar from './components/Navbar'
import Profile from './components/Profile'
import Skills from './components/Skills'
import Project from './components/Project'
import css from "./img/icon_css.svg"
import html from "./img/icon_html.svg"
import js from "./img/icon_js.svg"
import icon_react from "./img/react.svg"
import Footer from './components/Footer'
import { useTheme } from './hooks/use-theme'


const App = () => {

  const { theme, setTheme} = useTheme()
  
  const items = [
    {
      id: 1,
      img: css,
    },
    {
      id: 2,
      img: html,
    },
    {
      id: 3,
      img: js,
    },
    {
      id: 4,
      img: icon_react,
    },
  ]

  return (
    <>
      <Navbar />
      
      <Profile />
      <Skills items={items} />
      <Project />
      <Footer/>
    </>
  )
}

export default App
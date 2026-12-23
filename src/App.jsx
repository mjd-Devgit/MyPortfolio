import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Window from './components/window.jsx'
import {translations} from './translations.js'
import './styles/themes.css'
import './styles/window.css'

function App() {
  const [language, setLanguage] = useState('en')
  const [theme, setTheme] = useState('black')
  const [section, setSection] = useState('home')
  const [background, setBackground] = useState('ParticleNetwork')
  const languages = ['en', 'fr', 'ar']

  return (
    <Window language={language} setLanguage={setLanguage} theme={theme} setTheme={setTheme} languages={languages} translations={translations} section={section} setSection={setSection} background={background} setBackground={setBackground}/>
  );
}

export default App

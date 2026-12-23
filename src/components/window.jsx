import BackgroundManager from "./backgrounds/BackgroundManager.jsx"
import Home from "./home.jsx"
import About from "./about.jsx"
import Skills from "./skills.jsx"
import Projects from "./projects.jsx"
import Contact from "./contact.jsx"
export default function Window({ language, setLanguage, theme, setTheme,languages , translations,section, setSection, background, setBackground}) {
    const t  = translations[language];
    return (
    <div className={`global-container theme-${theme}`}>
        <div className={`terminal-window theme-${theme}`} style={theme === "white" ? { border: "1px solid black" } : undefined}>
                    <div className="terminal-canvas">
                        
                        <BackgroundManager theme = {theme} background = {background}/>
                    </div>
            <div className="terminal-header">
                <nav className="terminal-nav">
                    <ul className="terminal-nav-list">
                    {Object.keys(t.nav).map((sec, index) => (
                        <li 
                            key={index} 
                            className={sec === section ? `selected-section-${theme}` : ''} 
                            onClick={() => setSection(sec)}
                        >
                            {t.nav[sec]}
                        </li>
                    ))}
                    </ul>
                </nav>
                <div className="terminal-parameters">
                    <div className="terminal-Theme">
                        <p>{t.params.themes}</p>
                        <ul className="terminal-Theme-list">
                            {Object.keys(t.themesName).map((th, index) =>(
                                <li className={`${theme === th ? `selected` : ''}-${theme}`} key={index} onClick ={()=> setTheme(th)}>
                                    {t.themesName[th]}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="terminal-Language">
                        <p>{t.params.languages}</p>
                        <ul className="terminal-Language-list">
                            {Object.keys(t.languagesName).map((lang, index) => (
                                <li className={`${language === lang ? `selected` : ''}-${theme}`} key={index} onClick={() => setLanguage(lang)}>
                                    {t.languagesName[lang]}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="terminal-background">
                        <p>{t.params.backgrounds}</p>
                        <ul className="terminal-background-list">
                            {Object.keys(t.backgrounds).map((bg, index) => (
                                <li className={`${background === bg ? `selected` : ''}-${theme}`} key={index}onClick={() => setBackground(bg)}>
                                    {t.backgrounds[bg]}
                                </li>
                            ))}
                            </ul>
                    </div>
                </div>
            </div>
            <div className="terminal-content">
                <div className="terminal-section">
                    {section === 'home' && <Home language={language} theme={theme} translations={translations} />}
                    {section === 'about' && <About language={language} theme={theme} translations={translations} />}
                    {section === 'skills' && <Skills language={language} theme={theme} translations={translations} />}
                    {section === 'projects' && <Projects language={language} theme={theme} translations={translations} />}
                    {section === 'contact' && <Contact language={language} theme={theme} translations={translations} />}
                </div>  
            </div>
        </div>
    </div>
  );
}
export default function About({ language, theme, translations }) {
    const t = translations[language];
    return (
        <div className={`home-container theme-${theme}`}>
            <h1>{t.nav.about}</h1>
            <p>Learn more about me!</p>
        </div>
    );
}
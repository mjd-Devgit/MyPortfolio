export default function Projects({ language, theme, translations }) {
    const t = translations[language];
    return (
        <div className={`home-container theme-${theme}`}>
            <h1>{t.nav.projects}</h1>
            <p>Here are my projects!</p>
        </div>
    );
}
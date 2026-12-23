export default function Skills({ language, theme, translations }) {
    const t = translations[language];
    return (
        <div className={`home-container theme-${theme}`}>
            <h1>{t.nav.skills}</h1>
            <p>here are my skills!</p>
        </div>
    );
}
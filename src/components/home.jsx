export default function Home({ language, theme, translations }) {
    const t = translations[language];
    return (
        <div className={`home-container theme-${theme}`}>
            <h1>{t.nav.home}</h1>
            <p>Welcome to my portfolio home!</p>
        </div>
    );
}
export default function Contact({ language, theme, translations }) {
    const t = translations[language];
    return (
        <div className={`home-container theme-${theme}`}>
            <h1>{t.nav.contact}</h1>
            <p>Feel free to reach out!</p>
        </div>
    );
}
import MatrixRain from "./MatrixRain.jsx";
import ParticleNetwork from "./ParticleNetwork.jsx";
import StarField from "./StarField.jsx";

const THEME_COLORS = {
    white: {
        bgColor: "#f8fafc",
        matrixBgColor: "rgba(248, 250, 252, 0.05)", 
        textColor: "#0f172a",
    },
    black: {
        bgColor: "#000000",
        matrixBgColor: "rgba(0, 0, 0, 0.05)",
        textColor: "#f3f4f6",
    },
    cyberpunk: {
        bgColor: "#000000",
        matrixBgColor: "rgba(0, 0, 0, 0.05)",
        textColor: "#22c55e",
    },
};

export default function BackgroundManager({ theme, background }) {
    const colors = THEME_COLORS[theme] || THEME_COLORS.black;

    return (
        <>
            {background === "MatrixRain" && (
                <MatrixRain bgColor={colors.matrixBgColor} textColor={colors.textColor} />
            )}
            {background === "ParticleNetwork" && (
                <ParticleNetwork bgColor={colors.bgColor} textColor={colors.textColor} />
            )}
            {background === "StarField" && (
                <StarField bgColor={colors.bgColor} textColor={colors.textColor} />
            )}
        </>
    );
}
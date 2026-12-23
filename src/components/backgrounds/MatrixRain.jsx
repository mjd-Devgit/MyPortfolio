import { useRef, useEffect } from 'react';

export default function MatrixRain({ bgColor, textColor }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const alphabet = '0123456789';
    const fontSize = 16;
    let columns = canvas.width / fontSize;
    let drops = [];
    
    for (let x = 0; x < columns; x++) {
      drops[x] = 1;
    }

    const draw = () => {
      // Utilise bgColor pour l'effet de fondu/traînée, adapté au thème
      ctx.fillStyle = bgColor || 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = textColor;
      ctx.font = fontSize + 'px monospace';

      // Recalcule les colonnes si la fenêtre a été agrandie
      columns = canvas.width / fontSize;
      while (drops.length < columns) {
        drops.push(Math.random() * canvas.height / fontSize);
      }

      for (let i = 0; i < drops.length; i++) {
        const randomIndex = Math.floor(Math.random() * alphabet.length);
        const text = alphabet[randomIndex];

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, [bgColor, textColor]);

  return (
    <div style={{ backgroundColor: 'transparent', width: '100%', height: '100%' }}>
      <canvas ref={canvasRef} style={{ display: 'block' }} />
    </div>
  );
}
import { useRef, useEffect } from 'react';

export default function StarField({ bgColor = 'transparent', textColor = '#ffffff', starCount = 400, starSize = 3, speed = 2 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let stars = [];

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    class Star {
      constructor() {
        this.x = (Math.random() - 0.5) * canvas.width;
        this.y = (Math.random() - 0.5) * canvas.height;
        this.z = Math.random() * canvas.width;
        this.pz = this.z;
      }
      
      update() {
        this.z = this.z - speed;
        if (this.z < 1) {
          this.z = canvas.width;
          this.x = (Math.random() - 0.5) * canvas.width;
          this.y = (Math.random() - 0.5) * canvas.height;
          this.pz = this.z;
        }
      }
      
      draw() {
        let sx = (this.x / this.z) * canvas.width + canvas.width / 2;
        let sy = (this.y / this.z) * canvas.height + canvas.height / 2;
        let radius = (1 - this.z / canvas.width) * starSize;
        
        ctx.beginPath();
        ctx.arc(sx, sy, Math.abs(radius), 0, Math.PI * 2);
        ctx.fillStyle = textColor;
        ctx.fill();
        
        let px = (this.x / this.pz) * canvas.width + canvas.width / 2;
        let py = (this.y / this.pz) * canvas.height + canvas.height / 2;
        
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = textColor;
        ctx.lineWidth = radius;
        ctx.stroke();
        
        this.pz = this.z;
      }
    }

    const init = () => {
      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push(new Star());
      }
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (bgColor && bgColor !== 'transparent') {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      for (let i = 0; i < stars.length; i++) {
        stars[i].update();
        stars[i].draw();
      }
    };

    window.addEventListener('resize', handleResize);
    
    handleResize();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [bgColor, textColor, starCount, starSize, speed]);

  return <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />;
}
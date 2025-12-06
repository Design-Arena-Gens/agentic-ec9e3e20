'use client';

import { useRef } from 'react';

export default function Home() {
  const canvasRef = useRef(null);

  const downloadLogo = (size) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, size, size);
    gradient.addColorStop(0, '#FF0000');
    gradient.addColorStop(0.5, '#FF1744');
    gradient.addColorStop(1, '#D50000');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);

    // Play button background circle
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.35, 0, Math.PI * 2);
    ctx.fill();

    // Play triangle
    ctx.fillStyle = '#FF0000';
    ctx.beginPath();
    const centerX = size / 2;
    const centerY = size / 2;
    const triangleSize = size * 0.18;
    ctx.moveTo(centerX - triangleSize * 0.4, centerY - triangleSize);
    ctx.lineTo(centerX - triangleSize * 0.4, centerY + triangleSize);
    ctx.lineTo(centerX + triangleSize * 0.8, centerY);
    ctx.closePath();
    ctx.fill();

    // Heart shape (love)
    ctx.fillStyle = '#FFD700';
    ctx.save();
    ctx.translate(size * 0.25, size * 0.22);
    ctx.scale(size / 800, size / 800);

    ctx.beginPath();
    ctx.moveTo(75, 40);
    ctx.bezierCurveTo(75, 37, 70, 25, 50, 25);
    ctx.bezierCurveTo(20, 25, 20, 62.5, 20, 62.5);
    ctx.bezierCurveTo(20, 80, 40, 102, 75, 120);
    ctx.bezierCurveTo(110, 102, 130, 80, 130, 62.5);
    ctx.bezierCurveTo(130, 62.5, 130, 25, 100, 25);
    ctx.bezierCurveTo(85, 25, 75, 37, 75, 40);
    ctx.fill();
    ctx.restore();

    // "2" number
    ctx.fillStyle = '#FFD700';
    ctx.font = `bold ${size * 0.15}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('2', size * 0.75, size * 0.22);

    // Text "love2watch"
    ctx.fillStyle = 'white';
    ctx.font = `bold ${size * 0.11}px Arial`;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = size * 0.01;
    ctx.shadowOffsetX = size * 0.005;
    ctx.shadowOffsetY = size * 0.005;
    ctx.fillText('love2watch', size / 2, size * 0.83);

    // Download
    const link = document.createElement('a');
    link.download = `love2watch-logo-${size}x${size}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{
        color: 'white',
        fontSize: '3rem',
        marginBottom: '1rem',
        textAlign: 'center',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
      }}>
        love2watch
      </h1>

      <p style={{
        color: '#aaa',
        fontSize: '1.2rem',
        marginBottom: '3rem',
        textAlign: 'center'
      }}>
        YouTube Channel Logo
      </p>

      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '20px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
        marginBottom: '2rem'
      }}>
        <svg width="400" height="400" viewBox="0 0 800 800">
          <defs>
            <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#FF0000', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#FF1744', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#D50000', stopOpacity: 1 }} />
            </linearGradient>
            <filter id="shadow">
              <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.3"/>
            </filter>
          </defs>

          <rect width="800" height="800" fill="url(#bgGradient)" rx="0"/>

          <circle cx="400" cy="400" r="280" fill="rgba(255, 255, 255, 0.95)"/>

          <polygon points="360,260 360,540 560,400" fill="#FF0000"/>

          <g transform="translate(130, 130) scale(0.7)">
            <path d="M75,40 C75,37 70,25 50,25 C20,25 20,62.5 20,62.5 C20,80 40,102 75,120 C110,102 130,80 130,62.5 C130,62.5 130,25 100,25 C85,25 75,37 75,40 Z"
                  fill="#FFD700" filter="url(#shadow)"/>
          </g>

          <text x="600" y="200" fontSize="120" fontWeight="bold" fill="#FFD700" textAnchor="middle" filter="url(#shadow)">2</text>

          <text x="400" y="680" fontSize="88" fontWeight="bold" fill="white" textAnchor="middle" filter="url(#shadow)">
            love2watch
          </text>
        </svg>
      </div>

      <div style={{
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <button
          onClick={() => downloadLogo(800)}
          style={{
            background: 'linear-gradient(135deg, #FF0000, #FF1744)',
            color: 'white',
            border: 'none',
            padding: '15px 30px',
            fontSize: '1rem',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(255,0,0,0.3)',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          Download 800x800
        </button>

        <button
          onClick={() => downloadLogo(2048)}
          style={{
            background: 'linear-gradient(135deg, #FF0000, #FF1744)',
            color: 'white',
            border: 'none',
            padding: '15px 30px',
            fontSize: '1rem',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(255,0,0,0.3)',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          Download 2048x2048 (HD)
        </button>

        <button
          onClick={() => downloadLogo(512)}
          style={{
            background: 'linear-gradient(135deg, #FF0000, #FF1744)',
            color: 'white',
            border: 'none',
            padding: '15px 30px',
            fontSize: '1rem',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(255,0,0,0.3)',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          Download 512x512
        </button>
      </div>

      <div style={{
        marginTop: '3rem',
        color: '#888',
        textAlign: 'center',
        maxWidth: '600px'
      }}>
        <p>Logo features:</p>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>❤️ Heart symbol representing "love"</li>
          <li>🎬 YouTube play button for watch content</li>
          <li>2️⃣ Number "2" connecting love to watch</li>
          <li>🎨 YouTube red color scheme</li>
        </ul>
      </div>
    </div>
  );
}

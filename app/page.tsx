"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation'; // هێنانی useRouter بۆ گۆڕینی لاپەڕە
import Link from "next/link";
const Page: React.FC = () => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const router = useRouter(); // دروستکردنی ئۆبجێکتی ڕاوتەر

  useEffect(() => {
    // دروستکردنی ئەستێرەکان بۆ باکگراوند
    const starsContainer = document.getElementById("stars-bg");
    if (starsContainer && starsContainer.innerHTML === "") {
      for (let i = 0; i < 120; i++) {
        const star = document.createElement("div");
        star.className = "star-element";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDuration = (20 + Math.random() * 40) + "s";
        starsContainer.appendChild(star);
      }
    }
  }, []);

  const handleLogin = () => {
    // پشکنینی زانیارییەکان
    if (username === "darfatnazir" && password === "221811") {
      // ناردنی بەکارهێنەر بۆ لاپەڕەی داشبۆرد
      // تێبینی: دەبێت ناوی فایلی ناو فۆڵدەری dash کرابێتە page.tsx
      router.push("/dashboard"); 
    } else {
      setError("Wrong username or password");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div style={styles.body}>
      <div id="stars-bg" className="stars-container"></div>

      <div style={styles.card}>
        <div style={styles.logo}>SuperLunax</div>
        <div style={styles.subText}>Secure Desktop Login</div>

        {error && <div style={styles.errorBox}>{error}</div>}

        <div style={styles.inputGroup}>
          <input
            style={styles.input}
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div style={styles.inputGroup}>
          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        <button 
          style={styles.button} 
          onClick={handleLogin}
          onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Login
        </button>

        <div style={styles.footer}>
          Desktop Management System
        </div>
      </div>

      <style>{`
        .stars-container {
          position: fixed;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          overflow: hidden;
          z-index: 0;
        }
        .star-element {
          position: absolute;
          width: 3px;
          height: 3px;
          background: white;
          border-radius: 50%;
          opacity: 0.8;
          animation: moveStar linear infinite;
        }
        @keyframes moveStar {
          from { transform: translateY(0); }
          to { transform: translateY(-1200px); }
        }
      `}</style>
    </div>
  );
};

// ستایلەکانی لاپەڕەکە
const styles: { [key: string]: React.CSSProperties } = {
  body: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(120deg,#020617,#0a1a3a,#0f2a5c)',
    overflow: 'hidden',
    color: 'white',
    position: 'relative'
  },
  card: {
    width: '420px',
    backgroundColor: 'rgba(10,10,25,0.85)',
    borderRadius: '20px',
    padding: '40px',
    backdropFilter: 'blur(15px)',
    border: '1px solid rgba(255,255,255,0.1)',
    boxShadow: '0 40px 80px rgba(0,0,0,0.8)',
    textAlign: 'center',
    zIndex: 1
  },
  logo: {
    fontSize: '36px',
    fontWeight: 600,
    letterSpacing: '2px',
    marginBottom: '10px',
    background: 'linear-gradient(90deg,#4facfe,#00f2fe)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subText: {
    fontSize: '13px',
    color: '#aaa',
    marginBottom: '30px'
  },
  inputGroup: {
    marginBottom: '15px'
  },
  input: {
    width: '100%',
    padding: '12px',
    borderRadius: '10px',
    border: '1px solid #1e293b',
    background: '#020617',
    color: 'white',
    fontSize: '14px',
    outline: 'none',
    transition: '0.2s'
  },
  button: {
    width: '100%',
    padding: '14px',
    borderRadius: '10px',
    border: 'none',
    background: 'linear-gradient(90deg,#2563eb,#38bdf8)',
    color: 'white',
    fontWeight: 600,
    fontSize: '14px',
    cursor: 'pointer',
    transition: '0.3s',
    marginTop: '10px'
  },
  errorBox: {
    background: '#2a1515',
    border: '1px solid #ff4d4d',
    color: '#ff4d4d',
    padding: '10px',
    borderRadius: '8px',
    fontSize: '13px',
    marginBottom: '15px'
  },
  footer: {
    marginTop: '25px',
    fontSize: '12px',
    color: '#888'
  }
};

export default Page;
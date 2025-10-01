import React from 'react';

const MissingYouPage = () => {
  return (
    <div className="missing-you-container">
      {/* ================================
        STYLE BLOCK: CSS ธีมชมพูและหัวใจ
        ================================
      */}
      <style>
        {`
          /* Animation Keyframes สำหรับหัวใจเต้น */
          @keyframes heartbeat {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }

          /* Animation Keyframes สำหรับหัวใจลอย */
          @keyframes float {
            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
            50% { transform: translateY(-20px) rotate(5deg); opacity: 0.8; }
            100% { transform: translateY(0) rotate(0deg); opacity: 1; }
          }

          /* Global Styles */
          body, html, #root, .missing-you-container {
            min-height: 100vh;
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: #ffe6f2; /* ชมพูอ่อนหวานๆ */
            overflow: hidden; /* ซ่อนส่วนที่เกินขอบ */
          }

          .missing-you-container {
            position: relative;
            width: 100%;
            flex-direction: column;
          }

          /* Heart Message Box */
          .message-box {
            background-color: rgba(255, 255, 255, 0.85); /* พื้นหลังขาวใส */
            padding: 40px 60px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(255, 105, 180, 0.4); /* เงาสีชมพู */
            text-align: center;
            z-index: 10;
            animation: heartbeat 2.5s infinite; /* แอนิเมชั่นหัวใจเต้น */
          }

          .message-box h1 {
            font-size: 4rem;
            color: #ff1493; /* ชมพูเข้ม (Deep Pink) */
            margin: 0;
            text-shadow: 2px 2px 4px rgba(255, 255, 255, 0.8);
          }
          
          .message-box h2 {
            font-size: 1.5rem;
            color: #ff69b4; /* ชมพูอมม่วง (Hot Pink) */
            margin-top: 10px;
          }

          /* Floating Hearts */
          .heart {
            position: absolute;
            font-size: 2rem;
            color: #ff69b4;
            opacity: 0.7;
            pointer-events: none; /* ไม่รบกวนการคลิก */
            animation: float 5s ease-in-out infinite alternate;
          }
          
          /* ตำแหน่งและขนาดหัวใจแบบสุ่ม */
          .heart:nth-child(1) { top: 10%; left: 5%; font-size: 3rem; animation-duration: 4s; }
          .heart:nth-child(2) { top: 20%; right: 15%; font-size: 1.5rem; animation-duration: 6s; }
          .heart:nth-child(3) { bottom: 5%; left: 30%; font-size: 2.5rem; animation-duration: 5s; }
          .heart:nth-child(4) { bottom: 25%; right: 5%; font-size: 2rem; animation-duration: 7s; }
          .heart:nth-child(5) { top: 40%; left: 45%; font-size: 1rem; animation-duration: 4.5s; }
          .heart:nth-child(6) { top: 5%; right: 40%; font-size: 3.5rem; animation-duration: 5.5s; }
          .heart:nth-child(7) { bottom: 15%; left: 15%; font-size: 1.8rem; animation-duration: 6.5s; }
          .heart:nth-child(8) { top: 60%; right: 30%; font-size: 2.2rem; animation-duration: 5s; }
        `}
      </style>

      {/* หัวใจลอยน่ารักๆ */}
      <div className="heart">💖</div>
      <div className="heart">❤️</div>
      <div className="heart">💖</div>
      <div className="heart">❤️</div>
      <div className="heart">💖</div>
      <div className="heart">❤️</div>
      <div className="heart">💖</div>
      <div className="heart">❤️</div>

      {/* กล่องข้อความหลัก */}
      <div className="message-box">
        <h1>คิดถึงนะ</h1>
        <h2>อยากเจอเร็วๆ จัง!</h2>
      </div>
    </div>
  );
};

export default MissingYouPage;
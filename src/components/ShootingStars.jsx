// [FRONTEND CHANGE START: Shooting Stars Background Component]
'use client';

import React from 'react';

const shootingStarsData = [
  { id: 1, top: '6%', right: '12%', delay: '0s', duration: '5.2s', width: '140px' },
  { id: 2, top: '15%', right: '38%', delay: '2.8s', duration: '6.5s', width: '160px' },
  { id: 3, top: '4%', right: '62%', delay: '5.5s', duration: '5.8s', width: '125px' },
  { id: 4, top: '22%', right: '20%', delay: '7.8s', duration: '6.2s', width: '150px' },
  { id: 5, top: '10%', right: '78%', delay: '10.5s', duration: '5.5s', width: '135px' },
  { id: 6, top: '26%', right: '48%', delay: '13.2s', duration: '6.8s', width: '155px' },
];

const twinklingStars = [
  { id: 1, top: '9%', left: '16%', size: 2.5, delay: '0.4s', duration: '3.2s' },
  { id: 2, top: '14%', left: '44%', size: 3, delay: '1.5s', duration: '4s' },
  { id: 3, top: '7%', left: '72%', size: 2, delay: '2.2s', duration: '3.6s' },
  { id: 4, top: '23%', left: '88%', size: 2.5, delay: '0.8s', duration: '4.4s' },
  { id: 5, top: '30%', left: '22%', size: 2, delay: '1.9s', duration: '3.8s' },
  { id: 6, top: '18%', left: '80%', size: 3, delay: '2.9s', duration: '3.4s' },
  { id: 7, top: '36%', left: '58%', size: 2, delay: '0.2s', duration: '4.8s' },
  { id: 8, top: '5%', left: '30%', size: 2.5, delay: '2.5s', duration: '3.7s' },
  { id: 9, top: '27%', left: '6%', size: 2, delay: '1.1s', duration: '4.1s' },
  { id: 10, top: '12%', left: '92%', size: 2.5, delay: '3.1s', duration: '3.5s' },
];

const ShootingStars = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-[2]">
      {/* 1. Bintang Berkelap-kelip (Twinkling Starlight) */}
      {twinklingStars.map((star) => (
        <span
          key={`twinkle-${star.id}`}
          className="absolute rounded-full bg-white animate-twinkle will-change-transform"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
            boxShadow: '0 0 6px rgba(255, 255, 255, 0.8), 0 0 12px rgba(0, 245, 212, 0.5)',
          }}
        />
      ))}

      {/* 2. Bintang Jatuh dengan Ekor Gradasi Cahaya (Shooting Stars) */}
      {shootingStarsData.map((star) => (
        <div
          key={`shooting-${star.id}`}
          className="absolute h-[2px] origin-right will-change-transform animate-shooting-star"
          style={{
            top: star.top,
            right: star.right,
            width: star.width,
            animationDelay: star.delay,
            animationDuration: star.duration,
            background: 'linear-gradient(90deg, #FFFFFF 0%, rgba(255, 221, 57, 0.9) 25%, rgba(250, 97, 134, 0.65) 55%, rgba(0, 245, 212, 0.25) 80%, transparent 100%)',
            boxShadow: '0 0 8px #ffffff, 0 0 16px rgba(250, 97, 134, 0.7), 0 0 24px rgba(0, 245, 212, 0.4)',
            borderRadius: '9999px',
          }}
        >
          {/* Kepala Meteor Bercahaya Terang */}
          <span
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_#ffffff,0_0_20px_#FFDD39]"
          />
        </div>
      ))}
    </div>
  );
};

export default ShootingStars;
// [FRONTEND CHANGE END: Shooting Stars Background Component]
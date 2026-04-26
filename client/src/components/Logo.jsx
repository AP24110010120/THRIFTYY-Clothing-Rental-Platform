import React from 'react';

const Logo = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 400 400" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M 200 340 L 175 250 C 160 210 145 195 125 190 C 165 210 180 180 180 160 C 180 145 160 135 140 145 C 100 165 60 100 60 70 C 100 110 140 120 170 100 C 185 90 195 90 200 90 C 205 90 215 90 230 100 C 260 120 300 110 340 70 C 340 100 300 165 260 145 C 240 135 220 145 220 160 C 220 180 235 210 275 190 C 255 195 240 210 225 250 L 200 340 Z" />
  </svg>
);

export default Logo;

import React from 'react';

const KaarwanLogo = ({ className = "" }: { className?: string }) => {
    // A stylized person shape to match the Kaarwan logo stars
    const Person = ({ color, x, y, scale = 1, rotate = 0 }: any) => (
        <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${rotate})`}>
            {/* Extended Arms */}
            <path d="M -16,-2 C -18,-8 -12,-12 -8,-10 L 0,0 L 8,-10 C 12,-12 18,-8 16,-2 L 5,5 C 2,7 -2,7 -5,5 Z" fill={color} />
            {/* Torso & Legs */}
            <path d="M -8,18 C -10,22 -14,20 -12,16 L -4,4 L 4,4 L 12,16 C 14,20 10,22 8,18 L 0,10 Z" fill={color} />
            {/* Torso core */}
            <circle cx="0" cy="4" r="5" fill={color} />
            {/* Head */}
            <circle cx="0" cy="-14" r="5.5" fill={color} />
        </g>
    );

    return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Main outer blue arch */}
            <path d="M 20,110 C 60,140 140,140 180,110 C 140,165 60,165 20,110 Z" fill="#0EA5E9" />
            {/* Inner blue crescent curve */}
            <path d="M 35,115 C 80,140 120,140 165,115 C 130,135 70,135 35,115 Z" fill="#0284C7" />

            {/* Red center person */}
            <Person color="#E11D48" x="100" y="88" scale={0.7} rotate={0} />

            {/* Inner Blue Ring */}
            <Person color="#0EA5E9" x="65" y="80" scale={0.5} rotate={-35} />
            <Person color="#0EA5E9" x="80" y="65" scale={0.55} rotate={-15} />
            <Person color="#0EA5E9" x="120" y="65" scale={0.55} rotate={15} />
            <Person color="#0EA5E9" x="135" y="80" scale={0.5} rotate={35} />

            {/* Outer Blue Ring */}
            <Person color="#0284C7" x="40" y="70" scale={0.65} rotate={-50} />
            <Person color="#0284C7" x="65" y="45" scale={0.75} rotate={-25} />
            <Person color="#0284C7" x="100" y="35" scale={0.8} rotate={0} />
            <Person color="#0284C7" x="135" y="45" scale={0.75} rotate={25} />
            <Person color="#0284C7" x="160" y="70" scale={0.65} rotate={50} />

            {/* Text rendering */}
            <text x="100" y="152" fontFamily="Arial, Helvetica, sans-serif" fontSize="27" fontWeight="900" fill="#E11D48" textAnchor="middle" letterSpacing="0.5">KAARWAN</text>
            <text x="100" y="178" fontFamily="Arial, Helvetica, sans-serif" fontSize="27" fontWeight="900" fill="#E11D48" textAnchor="middle" letterSpacing="0.5">FOUNDATION</text>
        </svg>
    );
};

export default KaarwanLogo;

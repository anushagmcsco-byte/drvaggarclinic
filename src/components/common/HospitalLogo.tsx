import React from 'react';

interface HospitalLogoProps {
  className?: string;
  size?: number | string;
  showMotto?: boolean;
}

export const HospitalLogo: React.FC<HospitalLogoProps> = ({
  className = 'w-12 h-12',
  size,
  showMotto = true
}) => {
  const inlineStyle = size ? { width: size, height: size } : undefined;

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 rounded-full select-none ${className}`}
      style={inlineStyle}
    >
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full drop-shadow-xs"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Upper curve path for arched text */}
          <path
            id="logo-text-arc"
            d="M 46,150 A 104,104 0 0,1 254,150"
            fill="none"
          />
          {/* Subtle drop shadow filter for depth */}
          <filter id="logo-subtle-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Outer Circular White Background */}
        <circle cx="150" cy="150" r="142" fill="#FFFFFF" />

        {/* Outer Red Ring Border */}
        <circle
          cx="150"
          cy="150"
          r="140"
          stroke="#C8102E"
          strokeWidth="16"
          fill="none"
        />

        {/* Arched Motto Text: "YOUR HEART IS IN SAFE HANDS" */}
        {showMotto && (
          <text
            fill="#B91C1C"
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="900"
            fontSize="18.5"
            letterSpacing="2.2px"
          >
            <textPath
              href="#logo-text-arc"
              startOffset="50%"
              textAnchor="middle"
              className="uppercase"
            >
              YOUR HEART IS IN SAFE HANDS
            </textPath>
          </text>
        )}

        {/* Center Emblem Group */}
        <g id="center-emblem" transform="translate(0, 10)">
          {/* Left Navy Blue Hand */}
          <path
            d="M 85,115 C 83,110 88,105 92,108 C 102,118 108,132 108,146 C 108,142 102,114 96,102 C 94,97 99,93 103,96 C 112,106 117,122 118,140 C 117,132 114,108 108,94 C 106,90 111,86 115,88 C 124,96 128,114 128,136 C 128,130 125,102 120,88 C 118,83 124,80 128,83 C 137,92 140,115 138,146 C 136,170 126,192 108,206 C 92,218 78,210 82,192 C 86,175 88,145 85,115 Z"
            fill="#0B1A66"
          />

          {/* Right Navy Blue Hand */}
          <path
            d="M 215,115 C 217,110 212,105 208,108 C 198,118 192,132 192,146 C 192,142 198,114 204,102 C 206,97 201,93 197,96 C 188,106 183,122 182,140 C 183,132 186,108 192,94 C 194,90 189,86 185,88 C 176,96 172,114 172,136 C 172,130 175,102 180,88 C 182,83 176,80 172,83 C 163,92 160,115 162,146 C 164,170 174,192 192,206 C 208,218 222,210 218,192 C 214,175 212,145 215,115 Z"
            fill="#0B1A66"
          />

          {/* Lower Connected Palm Base */}
          <path
            d="M 85,190 C 95,215 118,225 150,225 C 182,225 205,215 215,190 C 205,206 182,215 150,215 C 118,215 95,206 85,190 Z"
            fill="#0B1A66"
          />

          {/* Red Heart Outline */}
          <path
            d="M 150,186 C 147,183 112,152 112,122 C 112,104 125,92 141,92 C 148,92 150,96 150,96 C 150,96 152,92 159,92 C 175,92 188,104 188,122 C 188,152 153,183 150,186 Z"
            stroke="#C8102E"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#FFFFFF"
          />

          {/* Red Heartbeat ECG Line */}
          <path
            d="M 116,134 L 132,134 L 137,126 L 142,144 L 149,114 L 155,148 L 160,134 L 168,134"
            stroke="#C8102E"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Red Medical Cross (+) Symbol on Right Side of Heart */}
          <g transform="translate(166, 122)">
            {/* Cross Background Fill for Clarity */}
            <rect x="0" y="7" width="26" height="12" fill="#FFFFFF" />
            <rect x="7" y="0" width="12" height="26" fill="#FFFFFF" />

            {/* Red Cross Shape with Border */}
            <path
              d="M 7,0 L 19,0 L 19,7 L 26,7 L 26,19 L 19,19 L 19,26 L 7,26 L 7,19 L 0,19 L 0,7 L 7,7 Z"
              fill="#C8102E"
              stroke="#C8102E"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Inner White Medical Cross Accent */}
            <path
              d="M 9,3 L 17,3 L 17,9 L 23,9 L 23,17 L 17,17 L 17,23 L 9,23 L 9,17 L 3,17 L 3,9 L 9,9 Z"
              fill="#FFFFFF"
            />
          </g>
        </g>
      </svg>
    </div>
  );
};

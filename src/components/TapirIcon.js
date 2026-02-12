export default function TapirIcon({ isEating }) {
    return (
        <svg
            width="200"
            height="150"
            viewBox="0 0 200 150"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={isEating ? "animate-chomp" : "animate-float"}
            style={{ overflow: "visible" }}
        >
            <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <clipPath id="body-clip">
                    <ellipse cx="100" cy="80" rx="60" ry="40" />
                </clipPath>
            </defs>

            {/* Body Shadow/Glow */}
            <ellipse cx="100" cy="130" rx="50" ry="10" fill="black" opacity="0.3" filter="url(#glow)" />

            {/* Main Body (Malayan Tapir Pattern) */}
            <g clipPath="url(#body-clip)">
                {/* Black front */}
                <rect x="40" y="40" width="120" height="80" fill="#2d1b4e" />
                {/* White saddle */}
                <rect x="80" y="40" width="40" height="80" fill="#e0d0f5" />
            </g>

            {/* Head */}
            <circle cx="60" cy="70" r="25" fill="#2d1b4e" />

            {/* Snout (Trunk) */}
            <path
                d="M 40 70 Q 20 75 25 85 Q 35 90 45 80"
                fill="#2d1b4e"
                className={isEating ? "animate-snout" : ""}
            />

            {/* Eye */}
            <circle cx="55" cy="65" r="3" fill="#ffd700" filter="url(#glow)" />

            {/* Ear */}
            <path d="M 65 50 L 75 40 L 70 60 Z" fill="#2d1b4e" />
            <path d="M 72 43 L 74 41 L 71 45 Z" fill="#e0d0f5" /> {/* White tip */}

            {/* Legs */}
            <path d="M 70 110 L 70 125" stroke="#2d1b4e" strokeWidth="8" strokeLinecap="round" />
            <path d="M 130 110 L 130 125" stroke="#2d1b4e" strokeWidth="8" strokeLinecap="round" />

            {/* Eating Animation Styles */}
            <style jsx>{`
        .animate-chomp {
          animation: chomp 0.5s infinite;
        }
        @keyframes chomp {
          0% { transform: scale(1); }
          50% { transform: scale(1.05) rotate(-2deg); }
          100% { transform: scale(1); }
        }
        .animate-snout {
          animation: snoutMove 0.5s infinite;
        }
        @keyframes snoutMove {
          0% { d: path("M 40 70 Q 20 75 25 85 Q 35 90 45 80"); }
          50% { d: path("M 40 70 Q 15 65 20 75 Q 35 85 45 80"); }
          100% { d: path("M 40 70 Q 20 75 25 85 Q 35 90 45 80"); }
        }
      `}</style>
        </svg>
    );
}

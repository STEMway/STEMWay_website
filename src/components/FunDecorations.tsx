import { motion } from 'motion/react';

export function FloatingRobot() {
  return (
    <motion.svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        y: [0, -15, 0],
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute"
    >
      {/* Robot Head */}
      <motion.rect
        x="30"
        y="25"
        width="60"
        height="50"
        rx="8"
        fill="#7dd3fc"
        stroke="#0891b2"
        strokeWidth="3"
      />
      
      {/* Antenna */}
      <motion.line
        x1="60"
        y1="25"
        x2="60"
        y2="10"
        stroke="#0891b2"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <motion.circle
        cx="60"
        cy="10"
        r="5"
        fill="#fb923c"
        animate={{
          scale: [1, 1.3, 1],
          fill: ["#fb923c", "#fbbf24", "#fb923c"],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
      />
      
      {/* Eyes */}
      <motion.circle
        cx="45"
        cy="45"
        r="8"
        fill="#ffffff"
        animate={{
          scaleY: [1, 0.1, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 2,
        }}
      />
      <motion.circle cx="45" cy="45" r="4" fill="#1e293b" />
      
      <motion.circle
        cx="75"
        cy="45"
        r="8"
        fill="#ffffff"
        animate={{
          scaleY: [1, 0.1, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 2,
        }}
      />
      <motion.circle cx="75" cy="45" r="4" fill="#1e293b" />
      
      {/* Smile */}
      <motion.path
        d="M 45 60 Q 60 68 75 60"
        stroke="#0891b2"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      
      {/* Body */}
      <motion.rect
        x="35"
        y="80"
        width="50"
        height="35"
        rx="6"
        fill="#fed7d7"
        stroke="#f87171"
        strokeWidth="3"
      />
      
      {/* Buttons */}
      <motion.circle
        cx="50"
        cy="95"
        r="4"
        fill="#fbbf24"
        animate={{
          fill: ["#fbbf24", "#fb923c", "#fbbf24"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
      <motion.circle
        cx="70"
        cy="95"
        r="4"
        fill="#34d399"
        animate={{
          fill: ["#34d399", "#10b981", "#34d399"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 0.5,
        }}
      />
    </motion.svg>
  );
}

export function FloatingGear({ size = 60, color = "#fbbf24" }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        rotate: 360,
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <path
        d="M30 10 L32 18 L40 16 L38 24 L46 26 L42 32 L48 38 L40 40 L38 48 L32 44 L30 52 L28 44 L20 46 L22 38 L14 36 L18 30 L12 24 L20 22 L22 14 L28 18 L30 10Z"
        fill={color}
        opacity="0.7"
      />
      <circle cx="30" cy="30" r="8" fill="#ffffff" />
    </motion.svg>
  );
}

export function FloatingStars() {
  const stars = [
    { x: 10, y: 20, size: 8, delay: 0 },
    { x: 85, y: 40, size: 12, delay: 0.5 },
    { x: 30, y: 70, size: 10, delay: 1 },
    { x: 70, y: 15, size: 9, delay: 1.5 },
    { x: 50, y: 85, size: 11, delay: 2 },
  ];

  return (
    <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none">
      {stars.map((star, index) => (
        <motion.g
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: star.delay,
          }}
        >
          <motion.path
            d={`M ${star.x} ${star.y - star.size} L ${star.x + star.size * 0.3} ${star.y - star.size * 0.3} L ${star.x + star.size} ${star.y} L ${star.x + star.size * 0.3} ${star.y + star.size * 0.3} L ${star.x} ${star.y + star.size} L ${star.x - star.size * 0.3} ${star.y + star.size * 0.3} L ${star.x - star.size} ${star.y} L ${star.x - star.size * 0.3} ${star.y - star.size * 0.3} Z`}
            fill="#fbbf24"
            stroke="#f59e0b"
            strokeWidth="1"
          />
        </motion.g>
      ))}
    </svg>
  );
}

export function FloatingRocket() {
  return (
    <motion.svg
      width="80"
      height="100"
      viewBox="0 0 80 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        y: [0, -20, 0],
        x: [0, 5, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute"
    >
      {/* Rocket Body */}
      <motion.path
        d="M30 95 L30 40 Q30 20 40 10 Q50 20 50 40 L50 95 Z"
        fill="#7dd3fc"
        stroke="#0891b2"
        strokeWidth="2"
      />
      
      {/* Window */}
      <motion.circle
        cx="40"
        cy="35"
        r="8"
        fill="#dbeafe"
        stroke="#0891b2"
        strokeWidth="2"
      />
      <motion.circle
        cx="40"
        cy="35"
        r="4"
        fill="#60a5fa"
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
      
      {/* Fins */}
      <motion.path
        d="M30 75 L15 95 L30 90 Z"
        fill="#fb923c"
        stroke="#ea580c"
        strokeWidth="2"
      />
      <motion.path
        d="M50 75 L65 95 L50 90 Z"
        fill="#fb923c"
        stroke="#ea580c"
        strokeWidth="2"
      />
      
      {/* Flames */}
      <motion.g
        animate={{
          scaleY: [1, 1.3, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 0.5,
          repeat: Infinity,
        }}
      >
        <motion.path
          d="M35 95 L32 105 L38 100 L40 110 L42 100 L48 105 L45 95 Z"
          fill="#fbbf24"
        />
        <motion.path
          d="M37 95 L36 102 L40 98 L44 102 L43 95 Z"
          fill="#fb923c"
        />
      </motion.g>
      
      {/* Stars around rocket */}
      <motion.circle
        cx="15"
        cy="30"
        r="2"
        fill="#fbbf24"
        animate={{
          scale: [0, 1, 0],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 1,
        }}
      />
      <motion.circle
        cx="65"
        cy="50"
        r="2"
        fill="#fbbf24"
        animate={{
          scale: [0, 1, 0],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 0.5,
          repeatDelay: 1,
        }}
      />
    </motion.svg>
  );
}

export function FloatingCircuit() {
  return (
    <motion.svg
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        rotate: [0, 5, 0, -5, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute"
    >
      {/* Circuit lines */}
      <motion.path
        d="M20 50 L40 50"
        stroke="#10b981"
        strokeWidth="3"
        strokeLinecap="round"
        animate={{
          pathLength: [0, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
      <motion.path
        d="M60 50 L80 50"
        stroke="#10b981"
        strokeWidth="3"
        strokeLinecap="round"
        animate={{
          pathLength: [0, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 0.5,
        }}
      />
      <motion.path
        d="M50 30 L50 70"
        stroke="#10b981"
        strokeWidth="3"
        strokeLinecap="round"
        animate={{
          pathLength: [0, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 1,
        }}
      />
      
      {/* Nodes */}
      <motion.circle
        cx="40"
        cy="50"
        r="6"
        fill="#34d399"
        animate={{
          scale: [1, 1.3, 1],
          fill: ["#34d399", "#10b981", "#34d399"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
      <motion.circle
        cx="60"
        cy="50"
        r="6"
        fill="#34d399"
        animate={{
          scale: [1, 1.3, 1],
          fill: ["#34d399", "#10b981", "#34d399"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 0.5,
        }}
      />
      <motion.circle
        cx="50"
        cy="30"
        r="6"
        fill="#34d399"
        animate={{
          scale: [1, 1.3, 1],
          fill: ["#34d399", "#10b981", "#34d399"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 1,
        }}
      />
      <motion.circle
        cx="50"
        cy="70"
        r="6"
        fill="#34d399"
        animate={{
          scale: [1, 1.3, 1],
          fill: ["#34d399", "#10b981", "#34d399"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 1.5,
        }}
      />
      
      {/* Center chip */}
      <motion.rect
        x="42"
        y="42"
        width="16"
        height="16"
        rx="2"
        fill="#7dd3fc"
        stroke="#0891b2"
        strokeWidth="2"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </motion.svg>
  );
}

export function BouncingBalls({ colors = ['#7dd3fc', '#fb923c', '#fbbf24', '#34d399'] }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {colors.map((color, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `${20 + index * 25}%`,
            top: '10%',
          }}
          animate={{
            y: [0, 300, 0],
          }}
          transition={{
            duration: 2 + index * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.2,
          }}
        >
          <motion.div
            style={{
              width: 20 + index * 5,
              height: 20 + index * 5,
              backgroundColor: color,
              borderRadius: '50%',
              boxShadow: `0 0 20px ${color}80`,
            }}
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}

export function AnimatedCloud({ delay = 0 }) {
  return (
    <motion.svg
      width="100"
      height="60"
      viewBox="0 0 100 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ x: -100 }}
      animate={{
        x: ['0%', '100vw'],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        delay: delay,
        ease: "linear",
      }}
      className="absolute top-10"
    >
      <motion.path
        d="M25 40 Q15 40 15 30 Q15 20 25 20 Q25 10 35 10 Q45 10 45 20 Q55 15 65 20 Q75 25 75 35 Q75 45 65 45 L25 45 Q15 45 15 35 Q15 40 25 40Z"
        fill="#dbeafe"
        opacity="0.6"
      />
    </motion.svg>
  );
}

export function SparkleEffect({ x, y }: { x: number; y: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      initial={{ scale: 0, opacity: 1 }}
      animate={{
        scale: [0, 1.5, 0],
        opacity: [1, 0.8, 0],
      }}
      transition={{ duration: 0.6 }}
    >
      <svg width="30" height="30" viewBox="0 0 30 30">
        <motion.path
          d="M15 0 L17 13 L30 15 L17 17 L15 30 L13 17 L0 15 L13 13 Z"
          fill="#fbbf24"
          initial={{ rotate: 0 }}
          animate={{ rotate: 180 }}
          transition={{ duration: 0.6 }}
        />
      </svg>
    </motion.div>
  );
}

export function FloatingLightbulb() {
  return (
    <motion.svg
      width="60"
      height="80"
      viewBox="0 0 60 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        y: [0, -10, 0],
        rotate: [-5, 5, -5],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute"
    >
      {/* Bulb */}
      <motion.circle
        cx="30"
        cy="25"
        r="15"
        fill="#fbbf24"
        animate={{
          fill: ["#fbbf24", "#fef3c7", "#fbbf24"],
          filter: [
            "drop-shadow(0 0 5px #fbbf24)",
            "drop-shadow(0 0 15px #fbbf24)",
            "drop-shadow(0 0 5px #fbbf24)",
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
      
      {/* Light rays */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, index) => (
        <motion.line
          key={angle}
          x1="30"
          y1="25"
          x2={30 + Math.cos((angle * Math.PI) / 180) * 25}
          y2={25 + Math.sin((angle * Math.PI) / 180) * 25}
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: index * 0.1,
          }}
        />
      ))}
      
      {/* Base */}
      <motion.rect
        x="22"
        y="40"
        width="16"
        height="20"
        rx="2"
        fill="#94a3b8"
        stroke="#64748b"
        strokeWidth="2"
      />
      <motion.rect x="20" y="42" width="20" height="2" fill="#64748b" />
      <motion.rect x="20" y="47" width="20" height="2" fill="#64748b" />
      <motion.rect x="20" y="52" width="20" height="2" fill="#64748b" />
    </motion.svg>
  );
}

export function FloatingLED() {
  return (
    <motion.svg
      width="40"
      height="60"
      viewBox="0 0 40 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        y: [0, -8, 0],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute"
    >
      {/* LED Top */}
      <motion.ellipse
        cx="20"
        cy="15"
        rx="12"
        ry="15"
        fill="#ef4444"
        animate={{
          fill: ["#ef4444", "#fca5a5", "#ef4444"],
          filter: [
            "drop-shadow(0 0 3px #ef4444)",
            "drop-shadow(0 0 10px #ef4444)",
            "drop-shadow(0 0 3px #ef4444)",
          ],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
      />
      
      {/* LED Legs */}
      <motion.line x1="15" y1="30" x2="15" y2="50" stroke="#64748b" strokeWidth="2" />
      <motion.line x1="25" y1="30" x2="25" y2="50" stroke="#64748b" strokeWidth="2" />
      
      {/* Bends */}
      <motion.path d="M 15 50 L 10 55" stroke="#64748b" strokeWidth="2" fill="none" />
      <motion.path d="M 25 50 L 30 55" stroke="#64748b" strokeWidth="2" fill="none" />
    </motion.svg>
  );
}

export function FloatingBattery() {
  return (
    <motion.svg
      width="80"
      height="50"
      viewBox="0 0 80 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        y: [0, -10, 0],
        rotate: [-2, 2, -2],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute"
    >
      {/* Battery Body */}
      <motion.rect
        x="10"
        y="15"
        width="50"
        height="30"
        rx="4"
        fill="#34d399"
        stroke="#10b981"
        strokeWidth="2"
      />
      
      {/* Battery Terminal */}
      <motion.rect
        x="60"
        y="22"
        width="8"
        height="16"
        rx="2"
        fill="#10b981"
      />
      
      {/* Plus Sign */}
      <motion.line x1="20" y1="30" x2="28" y2="30" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <motion.line x1="24" y1="26" x2="24" y2="34" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      
      {/* Charge Level */}
      <motion.rect
        x="35"
        y="20"
        width="8"
        height="20"
        rx="1"
        fill="#ffffff"
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
      <motion.rect
        x="45"
        y="20"
        width="8"
        height="20"
        rx="1"
        fill="#ffffff"
        animate={{
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 0.3,
        }}
      />
    </motion.svg>
  );
}

export function FloatingCar() {
  return (
    <motion.svg
      width="100"
      height="60"
      viewBox="0 0 100 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        x: [0, 10, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute"
    >
      {/* Car Body */}
      <motion.rect
        x="20"
        y="30"
        width="60"
        height="20"
        rx="4"
        fill="#fb923c"
        stroke="#ea580c"
        strokeWidth="2"
      />
      
      {/* Car Top */}
      <motion.path
        d="M 30 30 L 35 15 L 60 15 L 65 30 Z"
        fill="#fb923c"
        stroke="#ea580c"
        strokeWidth="2"
      />
      
      {/* Windows */}
      <motion.rect x="37" y="18" width="10" height="10" rx="1" fill="#dbeafe" />
      <motion.rect x="52" y="18" width="10" height="10" rx="1" fill="#dbeafe" />
      
      {/* Wheels */}
      <motion.circle
        cx="35"
        cy="50"
        r="8"
        fill="#1e293b"
        stroke="#475569"
        strokeWidth="2"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.circle cx="35" cy="50" r="4" fill="#94a3b8" />
      
      <motion.circle
        cx="65"
        cy="50"
        r="8"
        fill="#1e293b"
        stroke="#475569"
        strokeWidth="2"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.circle cx="65" cy="50" r="4" fill="#94a3b8" />
    </motion.svg>
  );
}

export function FloatingMDFStructure() {
  return (
    <motion.svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        rotate: [0, 5, 0, -5, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute"
    >
      {/* MDF Structure - looks like a simple frame */}
      <motion.rect
        x="10"
        y="20"
        width="60"
        height="50"
        fill="#d4a574"
        stroke="#a0785d"
        strokeWidth="2"
        rx="2"
      />
      
      {/* Wood grain lines */}
      <motion.line x1="10" y1="30" x2="70" y2="30" stroke="#a0785d" strokeWidth="1" opacity="0.5" />
      <motion.line x1="10" y1="45" x2="70" y2="45" stroke="#a0785d" strokeWidth="1" opacity="0.5" />
      <motion.line x1="10" y1="60" x2="70" y2="60" stroke="#a0785d" strokeWidth="1" opacity="0.5" />
      
      {/* Screw holes */}
      <motion.circle cx="18" cy="28" r="2" fill="#64748b" />
      <motion.circle cx="62" cy="28" r="2" fill="#64748b" />
      <motion.circle cx="18" cy="62" r="2" fill="#64748b" />
      <motion.circle cx="62" cy="62" r="2" fill="#64748b" />
      
      {/* Center hole */}
      <motion.circle
        cx="40"
        cy="45"
        r="8"
        fill="none"
        stroke="#a0785d"
        strokeWidth="2"
      />
    </motion.svg>
  );
}

export function FloatingResistor() {
  return (
    <motion.svg
      width="60"
      height="30"
      viewBox="0 0 60 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        y: [0, -6, 0],
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute"
    >
      {/* Wire */}
      <motion.line x1="0" y1="15" x2="15" y2="15" stroke="#94a3b8" strokeWidth="2" />
      <motion.line x1="45" y1="15" x2="60" y2="15" stroke="#94a3b8" strokeWidth="2" />
      
      {/* Resistor Body */}
      <motion.rect
        x="15"
        y="8"
        width="30"
        height="14"
        rx="2"
        fill="#f5deb3"
        stroke="#d4a574"
        strokeWidth="2"
      />
      
      {/* Color Bands */}
      <motion.rect x="20" y="8" width="3" height="14" fill="#dc2626" />
      <motion.rect x="27" y="8" width="3" height="14" fill="#fbbf24" />
      <motion.rect x="34" y="8" width="3" height="14" fill="#7c2d12" />
      <motion.rect x="40" y="8" width="3" height="14" fill="#fbbf24" />
    </motion.svg>
  );
}

export function FloatingArduino() {
  return (
    <motion.svg
      width="70"
      height="90"
      viewBox="0 0 70 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        y: [0, -12, 0],
      }}
      transition={{
        duration: 3.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute"
    >
      {/* Arduino Board */}
      <motion.rect
        x="5"
        y="10"
        width="60"
        height="70"
        rx="4"
        fill="#22d3ee"
        stroke="#0891b2"
        strokeWidth="2"
      />
      
      {/* USB Port */}
      <motion.rect
        x="25"
        y="5"
        width="20"
        height="8"
        rx="2"
        fill="#94a3b8"
        stroke="#64748b"
        strokeWidth="1"
      />
      
      {/* Pin Headers */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.rect
          key={`left-${i}`}
          x="10"
          y={20 + i * 10}
          width="8"
          height="6"
          rx="1"
          fill="#1e293b"
        />
      ))}
      
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.rect
          key={`right-${i}`}
          x="52"
          y={20 + i * 10}
          width="8"
          height="6"
          rx="1"
          fill="#1e293b"
        />
      ))}
      
      {/* Chip in center */}
      <motion.rect
        x="25"
        y="35"
        width="20"
        height="20"
        rx="1"
        fill="#1e293b"
        stroke="#475569"
        strokeWidth="1"
        animate={{
          boxShadow: [
            "0 0 5px #22d3ee",
            "0 0 15px #22d3ee",
            "0 0 5px #22d3ee",
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
      
      {/* LED */}
      <motion.circle
        cx="15"
        cy="75"
        r="3"
        fill="#fbbf24"
        animate={{
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
        }}
      />
    </motion.svg>
  );
}

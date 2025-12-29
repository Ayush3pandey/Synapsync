// import React, { useState, useEffect } from 'react';
// import backgroundImage from '../images/bottom_image.png';
// import Bird from '../components/Bird';

// const EllipsusLanding = () => {
//   const [displayedText, setDisplayedText] = useState('');
//   const [showSubtitle, setShowSubtitle] = useState(false);
//   const [showButton, setShowButton] = useState(false);
//   const [showGreenArrow, setShowGreenArrow] = useState(false);
//   const [showWhiteArrow, setShowWhiteArrow] = useState(false);

//   const mainText = "Structure your path.";
//   const subtitle = "Lucidra is a mindful planning tool designed to bring clarity, focus, and direction to your days.";

//   // Generate random floating letters
//   const generateFloatingLetters = () => {
//     const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
//     return Array.from({ length: 60 }, (_, i) => ({
//       id: i,
//       char: letters[Math.floor(Math.random() * letters.length)],
//       x: Math.random() * 100,
//       y: Math.random() * 100,
//       delay: Math.random() * 8,
//       duration: 8 + Math.random() * 12,
//       size: 10 + Math.random() * 12,
//       moveX: (Math.random() - 0.5) * 60, // Random horizontal movement
//       moveY: (Math.random() - 0.5) * 40, // Random vertical movement
//       rotate: Math.random() * 360, // Random rotation
//       opacity: 0.1 + Math.random() * 0.15 // Varied opacity
//     }));
//   };

//   const [floatingLetters] = useState(generateFloatingLetters());

//   useEffect(() => {
//     // Show green arrow first
//     const greenArrowTimer = setTimeout(() => {
//       setShowGreenArrow(true);
//     }, 500);

//     // Start typing animation after green arrow
//     const typingTimer = setTimeout(() => {
//       let index = 0;
//       const typeInterval = setInterval(() => {
//         if (index <= mainText.length) {
//           setDisplayedText(mainText.slice(0, index));
//           index++;
//         } else {
//           clearInterval(typeInterval);
//           // Show subtitle after main text is complete
//           setTimeout(() => setShowSubtitle(true), 300);
//           // Show button after subtitle
//           setTimeout(() => setShowButton(true), 800);
//           // Show white arrow last
//           setTimeout(() => setShowWhiteArrow(true), 1200);
//         }
//       }, 80);
//       return () => clearInterval(typeInterval);
//     }, 1000);

//     return () => {
//       clearTimeout(greenArrowTimer);
//       clearTimeout(typingTimer);
//     };
//   }, []);

//   return (
//     <div className="min-h-screen bg-[#2a2b2b] text-white relative overflow-hidden">
//       {/* Floating Letters Background */}
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         {floatingLetters.map((letter) => (
//           <div
//             key={letter.id}
//             className="absolute text-dark-gray floating-letter"
//             style={{
//               left: `${letter.x}%`,
//               top: `${letter.y}%`,
//               fontSize: `${letter.size}px`,
//               opacity: letter.opacity,
//               '--move-x': `${letter.moveX}px`,
//               '--move-y': `${letter.moveY}px`,
//               '--rotate': `${letter.rotate}deg`,
//               '--duration': `${letter.duration}s`,
//               '--delay': `${letter.delay}s`,
//             }}
//           >
//             {letter.char}
//           </div>
//         ))}
//       </div>

//       {/* Main Content */}
//       <div className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-6">
//         {/* Green Arrow - Animated from bottom */}
//         <div className={`mb-8 transition-all duration-1000 ease-out transform ${
//           showGreenArrow ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
//         }`}>
//           <svg width="80" height="80" viewBox="0 0 100 100" className="text-green-400">
//             <path
//               d="M15 85 L15 25 L75 50 Z"
//               fill="currentColor"
//               className="drop-shadow-lg"
//             />
//           </svg>
//         </div>

//         {/* Main Heading with Typewriter Effect */}
//         <h1 className="text-6xl md:text-8xl font-bold text-center mb-8 leading-tight">
//           <span className="inline-block">
//             {displayedText}
//             <span className="animate-blink">|</span>
//           </span>
//         </h1>

//         {/* Subtitle with Fade In */}
//         <div className={`max-w-2xl text-center mb-12 transition-all duration-1000 ease-out ${
//           showSubtitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
//         }`}>
//           <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
//             {subtitle}
//           </p>
//         </div>


//       </div>

//       {/* White Arrow - Animated from right */}
//       <div className={`fixed top-1/2 right-8 transform -translate-y-1/2 transition-all duration-1000 ease-out ${
//         showWhiteArrow ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
//       }`}>
//         <svg width="60" height="60" viewBox="0 0 100 100" className="text-white">
//           <path
//             d="M20 20 L80 50 L20 80 L30 50 Z"
//             stroke="currentColor"
//             strokeWidth="2"
//             fill="none"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//         </svg>
//       </div>
//       <div className="absolute bottom-0 left-0 w-full z-5">
//           <img 
//             src={backgroundImage} 
//             alt="Bottom background" 
//             className="w-full h-auto object-cover"
//             style={{ 
//               maxHeight: '40vh', // Limits height to 40% of viewport
//               objectPosition: 'center bottom' // Positions image from bottom
//             }}
//           />
//       </div>
      
//       <div>
        
//         <Bird></Bird>
//       </div>

      
//       {/* Custom Styles */}
//       <style jsx>{`
//         @keyframes blink {
//           0%, 50% { opacity: 1; }
//           51%, 100% { opacity: 0; }
//         }
//         .animate-blink {
//           animation: blink 1s infinite;
//         }
        
//         @keyframes floatAround {
//           0% { 
//             transform: translateX(0) translateY(0) rotate(0deg);
//           }
//           25% { 
//             transform: translateX(var(--move-x)) translateY(calc(var(--move-y) * -1)) rotate(90deg);
//           }
//           50% { 
//             transform: translateX(calc(var(--move-x) * -1)) translateY(var(--move-y)) rotate(180deg);
//           }
//           75% { 
//             transform: translateX(var(--move-x)) translateY(calc(var(--move-y) * 0.5)) rotate(270deg);
//           }
//           100% { 
//             transform: translateX(0) translateY(0) rotate(360deg);
//           }
//         }
        
//         @keyframes fadeInOut {
//           0%, 100% { opacity: var(--base-opacity); }
//           50% { opacity: calc(var(--base-opacity) * 0.3); }
//         }
        
//         .floating-letter {
//           --base-opacity: 0.15;
//           animation: 
//             floatAround var(--duration) ease-in-out infinite,
//             fadeInOut calc(var(--duration) * 0.8) ease-in-out infinite;
//           animation-delay: var(--delay), calc(var(--delay) + 1s);
//           will-change: transform, opacity;
//         }
        
//         .floating-letter:hover {
//           --base-opacity: 0.4;
//           animation-duration: calc(var(--duration) * 0.5), calc(var(--duration) * 0.4);
//         }
        
//         .nav-tab {
//           position: relative;
//           display: inline-block;
//           padding: 10px 20px;
//           cursor: pointer;
//           border-radius: 8px;
//           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//           font-weight: 500;
//           letter-spacing: 0.025em;
//           overflow: hidden;
//         }
        
//         .nav-tab:hover {
//           color: #ffffff;
//           transform: translateY(-1px);
//           box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
//         }
        
//         .nav-tab-bg {
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(147, 51, 234, 0.8));
//           border-radius: 8px;
//           transform: scaleX(0);
//           transform-origin: left;
//           transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//           z-index: -1;
//         }
        
//         .nav-tab:hover .nav-tab-bg {
//           transform: scaleX(1);
//         }
        
//         .nav-tab::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           border: 1px solid rgba(255, 255, 255, 0.1);
//           border-radius: 8px;
//           transition: border-color 0.3s ease;
//           z-index: -1;
//         }
        
//         .nav-tab:hover::before {
//           border-color: rgba(255, 255, 255, 0.3);
//         }
//       `}</style>
//     </div>
//   );
// };

// export default EllipsusLanding;

























import React, { useState, useEffect } from 'react';
import backgroundImage from '../images/bo.png';
import birdBg from '../images/bird_background.png';
import Bird from '../components/Bird';

const EllipsusLanding = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [showGreenArrow, setShowGreenArrow] = useState(false);
  const [showWhiteArrow, setShowWhiteArrow] = useState(false);

  const mainText = "Structure your path.";
  const subtitle = "Lucidra is a mindful planning tool designed to bring clarity, focus, and direction to your days.";

  // Generate random floating letters
  const generateFloatingLetters = () => {
    const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return Array.from({ length: 60 }, (_, i) => ({
      id: i,
      char: letters[Math.floor(Math.random() * letters.length)],
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 12,
      size: 10 + Math.random() * 12,
      moveX: (Math.random() - 0.5) * 60, // Random horizontal movement
      moveY: (Math.random() - 0.5) * 40, // Random vertical movement
      rotate: Math.random() * 360, // Random rotation
      opacity: 0.1 + Math.random() * 0.15 // Varied opacity
    }));
  };

  const [floatingLetters] = useState(generateFloatingLetters());

  useEffect(() => {
    // Show green arrow first
    const greenArrowTimer = setTimeout(() => {
      setShowGreenArrow(true);
    }, 500);

    // Start typing animation after green arrow
    const typingTimer = setTimeout(() => {
      let index = 0;
      const typeInterval = setInterval(() => {
        if (index <= mainText.length) {
          setDisplayedText(mainText.slice(0, index));
          index++;
        } else {
          clearInterval(typeInterval);
          // Show subtitle after main text is complete
          setTimeout(() => setShowSubtitle(true), 300);
          // Show button after subtitle
          setTimeout(() => setShowButton(true), 800);
          // Show white arrow last
          setTimeout(() => setShowWhiteArrow(true), 1200);
        }
      }, 80);
      return () => clearInterval(typeInterval);
    }, 1000);

    return () => {
      clearTimeout(greenArrowTimer);
      clearTimeout(typingTimer);
    };
  }, []);
  return (
  <div className="h-screen w-full snap-y snap-proximity overflow-y-scroll scroll-smooth bg-[#2a2b2b] text-white">
    {/* Top Section */}
    <section className="h-screen snap-start relative">
      {/* Your full top section goes here (everything up to Bird) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingLetters.map((letter) => (
          <div
            key={letter.id}
            className="absolute text-dark-gray floating-letter"
            style={{
              left: `${letter.x}%`,
              top: `${letter.y}%`,
              fontSize: `${letter.size}px`,
              opacity: letter.opacity,
              '--move-x': `${letter.moveX}px`,
              '--move-y': `${letter.moveY}px`,
              '--rotate': `${letter.rotate}deg`,
              '--duration': `${letter.duration}s`,
              '--delay': `${letter.delay}s`,
            }}
          >
            {letter.char}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-6">
        {/* Green Arrow - Animated from bottom */}
        <div className={`mb-8 transition-all duration-1000 ease-out transform ${
          showGreenArrow ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          <svg width="80" height="80" viewBox="0 0 100 100" className="text-green-400">
            <path
              d="M15 85 L15 25 L75 50 Z"
              fill="currentColor"
              className="drop-shadow-lg"
            />
          </svg>
        </div>

        {/* Main Heading with Typewriter Effect */}
        <h1 className="text-6xl md:text-8xl font-bold text-center mb-8 leading-tight">
          <span className="inline-block">
            {displayedText}
            <span className="animate-blink">|</span>
          </span>
        </h1>

        {/* Subtitle with Fade In */}
        <div className={`max-w-2xl text-center mb-12 transition-all duration-1000 ease-out ${
          showSubtitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
            {subtitle}
          </p>
        </div>


      </div>

      {/* White Arrow - Animated from right */}
      <div className={`fixed top-1/2 right-8 transform -translate-y-1/2 transition-all duration-1000 ease-out ${
        showWhiteArrow ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
      }`}>
        <svg width="60" height="60" viewBox="0 0 100 100" className="text-white">
          <path
            d="M20 20 L80 50 L20 80 L30 50 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-full z-5">
          <img 
            src={backgroundImage} 
            alt="Bottom background" 
            className="w-full h-auto object-cover"
            style={{ 
              maxHeight: '40vh', // Limits height to 40% of viewport
              objectPosition: 'center bottom' // Positions image from bottom
            }}
          />
      </div>
    </section>

    {/* Second Page / Background Section */}
    <section className="h-screen snap-start relative flex items-center justify-center" style={{ backgroundImage: `url(${birdBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <Bird />
    </section>

    {/* Custom Styles */}
      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
        
        @keyframes floatAround {
          0% { 
            transform: translateX(0) translateY(0) rotate(0deg);
          }
          25% { 
            transform: translateX(var(--move-x)) translateY(calc(var(--move-y) * -1)) rotate(90deg);
          }
          50% { 
            transform: translateX(calc(var(--move-x) * -1)) translateY(var(--move-y)) rotate(180deg);
          }
          75% { 
            transform: translateX(var(--move-x)) translateY(calc(var(--move-y) * 0.5)) rotate(270deg);
          }
          100% { 
            transform: translateX(0) translateY(0) rotate(360deg);
          }
        }
        
        @keyframes fadeInOut {
          0%, 100% { opacity: var(--base-opacity); }
          50% { opacity: calc(var(--base-opacity) * 0.3); }
        }
        
        .floating-letter {
          --base-opacity: 0.15;
          animation: 
            floatAround var(--duration) ease-in-out infinite,
            fadeInOut calc(var(--duration) * 0.8) ease-in-out infinite;
          animation-delay: var(--delay), calc(var(--delay) + 1s);
          will-change: transform, opacity;
        }
        
        .floating-letter:hover {
          --base-opacity: 0.4;
          animation-duration: calc(var(--duration) * 0.5), calc(var(--duration) * 0.4);
        }
        
        .nav-tab {
          position: relative;
          display: inline-block;
          padding: 10px 20px;
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-weight: 500;
          letter-spacing: 0.025em;
          overflow: hidden;
        }
        
        .nav-tab:hover {
          color: #ffffff;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
        
        .nav-tab-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(147, 51, 234, 0.8));
          border-radius: 8px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: -1;
        }
        
        .nav-tab:hover .nav-tab-bg {
          transform: scaleX(1);
        }
        
        .nav-tab::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          transition: border-color 0.3s ease;
          z-index: -1;
        }
        
        .nav-tab:hover::before {
          border-color: rgba(255, 255, 255, 0.3);
        }
      `}</style>
  </div>
    );
};

export default EllipsusLanding;











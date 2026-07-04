import { useState, useEffect } from 'react';

const ROLES = ['Backend Engineer', 'Node.js Developer', 'API Builder'];

const TypewriterRoles = ({ className = '' }) => {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const tick = () => {
      const current = ROLES[roleIndex];

      if (!isDeleting) {
        charIndex += 1;
        setText(current.slice(0, charIndex));

        if (charIndex === current.length) {
          timeoutId = setTimeout(() => {
            isDeleting = true;
            tick();
          }, 2200);
          return;
        }
        timeoutId = setTimeout(tick, 70);
      } else {
        charIndex -= 1;
        setText(current.slice(0, charIndex));

        if (charIndex === 0) {
          isDeleting = false;
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
          timeoutId = setTimeout(tick, 400);
          return;
        }
        timeoutId = setTimeout(tick, 35);
      }
    };

    timeoutId = setTimeout(tick, 500);
    return () => clearTimeout(timeoutId);
  }, [roleIndex]);

  return (
    <span className={className}>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-300">
        {text}
      </span>
      <span className="cursor-blink text-emerald-400">|</span>
    </span>
  );
};

export default TypewriterRoles;

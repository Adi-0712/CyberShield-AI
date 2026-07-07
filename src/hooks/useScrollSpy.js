import { useState, useEffect } from 'react';

export function useScrollSpy(ids, offset = 120) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      // Check current scroll position relative to document sections
      let currentActive = '';
      
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentActive = id;
          }
        }
      }
      
      // Handle page top and bottom edge conditions
      if (window.scrollY < 80) {
        currentActive = ids[0];
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        currentActive = ids[ids.length - 1];
      }

      if (currentActive) {
        setActiveId(currentActive);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [ids, offset]);

  return activeId;
}
export default useScrollSpy;

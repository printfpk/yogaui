import React, { useEffect, useRef } from 'react';
import htmlContent from '../extracted_body.html?raw';

export default function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // The browser doesn't execute <script> tags injected via innerHTML.
    // We must manually create and append them to force execution.
    const scripts = containerRef.current.querySelectorAll('script');

    scripts.forEach(oldScript => {
      const newScript = document.createElement('script');

      Array.from(oldScript.attributes).forEach(attr => {
        newScript.setAttribute(attr.name, attr.value);
      });

      newScript.textContent = oldScript.textContent;
      oldScript.parentNode.replaceChild(newScript, oldScript);
    });

    // Use MutationObserver to replace logo dynamically even after Framer hydration
    const replaceLogo = () => {
      // Find logo wrappers (can be by data attribute or class if data attribute is removed)
      const links = containerRef.current.querySelectorAll('a[href="index.html"], a[href="./"], [data-framer-name="Logo"], [data-framer-name="Yoga pecat"], [data-framer-name="Zuffa pecat"], .framer-12q7imu');
      links.forEach(link => {
        // Check if it's a known logo wrapper or a link containing an SVG that acts as a logo
        const isPecat = link.getAttribute('data-framer-name') === 'Yoga pecat' || link.getAttribute('data-framer-name') === 'Zuffa pecat' || link.classList.contains('framer-12q7imu');
        const isMainLogo = link.getAttribute('data-framer-name') === 'Logo' || link.classList.contains('framer-3n1dhp');

        if (isMainLogo || isPecat || (link.tagName === 'A' && link.querySelector('.svgContainer'))) {
          const svgContainer = link.querySelector('.svgContainer') || link.querySelector('svg')?.parentElement;
          if (svgContainer) {
            svgContainer.style.display = 'none'; // Hide the original SVG
          }

          // Avoid appending multiple images
          if (!link.querySelector('img.yogacure-logo')) {
            const img = document.createElement('img');
            img.src = '/yogacure_logo.jpg';
            img.alt = 'YogaCure Logo';
            img.className = 'yogacure-logo';
            img.style.height = isPecat ? '60px' : '36px'; // Pecat is slightly larger
            img.style.width = isPecat ? '60px' : 'auto';
            img.style.borderRadius = '50%'; // Make it round if it's the seal
            if (!isPecat) img.style.borderRadius = '4px';
            img.style.objectFit = 'contain';

            link.style.display = 'flex';
            link.style.alignItems = 'center';
            link.style.justifyContent = 'center';
            link.appendChild(img);
          }
        }
      });

      // Update existing IG and FB links to point to portfolio
      const allLinks = containerRef.current.querySelectorAll('a');
      allLinks.forEach(link => {
        const text = link.textContent.trim();
        if (text === 'IG' || text === 'FB') {
          if (link.getAttribute('href') !== 'https://prashant-tau.vercel.app/') {
            link.setAttribute('href', 'https://prashant-tau.vercel.app/');
          }
        }
      });
    };

    const observer = new MutationObserver((mutations) => {
      replaceLogo();
    });

    observer.observe(containerRef.current, {
      childList: true,
      subtree: true,
      attributes: true
    });

    // Initial replace
    replaceLogo();

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} dangerouslySetInnerHTML={{ __html: htmlContent }} />
  );
}

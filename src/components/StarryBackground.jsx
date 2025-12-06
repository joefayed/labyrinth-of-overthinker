import './StarryBackground.css';

/**
 * Generates a string of box-shadow values to create a starfield effect.
 *
 * @param {number} count - The number of stars to generate.
 * @returns {string} A string of box-shadow values.
 */
const generateStars = (count) => {
    let stars = [];
    for (let i = 0; i < count; i++) {
      const x = Math.floor(Math.random() * 2000);
      const y = Math.floor(Math.random() * 2000);
      stars.push(`${x}px ${y}px #FFF`);
    }
    return stars.join(', ');
  };
  
  document.documentElement.style.setProperty('--small-stars-shadow', generateStars(200));
  document.documentElement.style.setProperty('--medium-stars-shadow', generateStars(100));
  document.documentElement.style.setProperty('--large-stars-shadow', generateStars(50));

/**
 * Renders a starry background effect.
 * This component creates a multi-layered starfield using CSS box-shadows.
 *
 * @returns {JSX.Element} The starry background component.
 */
const StarryBackground = () => {
  return (
    <div className="starry-background">
      <div className="stars-small"></div>
      <div className="stars-medium"></div>
      <div className="stars-large"></div>
    </div>
  );
};

export default StarryBackground;
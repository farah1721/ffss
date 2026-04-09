import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: string;
}

const SEO = ({ 
  title = 'Devlance - Premium Web Development & Digital Solutions',
  description = 'Transform your business with cutting-edge web development, mobile apps, and digital solutions. Expert team delivering scalable, secure, and innovative software.',
  keywords = 'web development, mobile apps, software development, digital solutions, custom software, SaaS development, API development, cloud solutions',
  image = '/og-image.jpg',
  type = 'website'
}: SEOProps) => {
  const location = useLocation();
  const url = `https://devlance.com${location.pathname}`;

  useEffect(() => {
    document.title = title;
    
    const metaTags = [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: image },
      { property: 'og:url', content: url },
      { property: 'og:type', content: type },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ];

    metaTags.forEach(({ name, property, content }) => {
      const attr = name ? 'name' : 'property';
      const value = name || property;
      let element = document.querySelector(`meta[${attr}="${value}"]`);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, value!);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    });
  }, [title, description, keywords, image, url, type]);

  return null;
};

export default SEO;

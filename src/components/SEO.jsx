import { useEffect } from 'react';

export default function SEO({ title, description }) {
  useEffect(() => {
    const defaultTitle = "V GROUP — Digital Experiences. Built for Growth.";
    const defaultDesc = "V GROUP is a modern digital solutions agency crafting high-performance websites, UI/UX design, branding, and bespoke technology solutions.";

    document.title = title ? `${title} | V GROUP` : defaultTitle;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description || defaultDesc);
    }
  }, [title, description]);

  return null;
}

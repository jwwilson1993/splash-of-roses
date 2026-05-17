import { business } from '../data/siteData.js';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-burgundy py-4 text-center text-xs text-white sm:text-sm">
      © {year} {business.name}. All rights reserved.
    </footer>
  );
}

import { about } from '../data/siteData.js';

export function AboutSection() {
  return (
    <section className="sr-only">
      <h2>{about.headline}</h2>
      <p>{about.body}</p>
    </section>
  );
}

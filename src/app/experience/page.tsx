import type { Metadata } from "next";
import { experience } from "@/lib/data/experience";
import { profile } from "@/lib/data/profile";

export const metadata: Metadata = { title: "Experience | Rahul Kadyan" };

export default function ExperiencePage() {
  return (
    <div className="site-shell portfolio-inner">
      <header className="page-heading">
        <h1>Experience</h1>
        <p>Internships in data science and machine learning, from modeling and data pipelines to reporting and deployment.</p>
      </header>
      <div className="details-grid">
        {experience.map((item) => (
          <article className="detail-panel experience-panel" key={item.id}>
            <p className="site-kicker">{item.duration}</p>
            <h2>{item.role}</h2>
            <p className="company-name">{item.company}</p>
            <ul className="plain-list">{item.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
          </article>
        ))}
      </div>
      <section className="portfolio-section">
        <div className="section-heading"><h2>Education</h2></div>
        <div className="detail-panel">
          <h3>{profile.education}</h3>
          <p>{profile.degree}</p>
        </div>
      </section>
    </div>
  );
}

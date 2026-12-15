import { Code2, Award, MapPin, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';

const stack = [
  ['Frontend', ['React', 'JavaScript', 'HTML5', 'CSS / Tailwind']],
  ['Backend', ['Node.js', 'Express.js', 'Python', 'Flask / Django']],
  ['Data & ML', ['Pandas', 'NumPy', 'scikit-learn', 'TensorFlow']],
  ['Tools', ['MongoDB', 'MySQL', 'Git / GitHub', 'Postman']],
];

export default function About() {
  return (
    <section id="about" className="section-shell section-pad">
      <SectionHeading
        eyebrow="ABOUT / 01"
        title="Curious by nature. Practical by design."
        copy="I enjoy turning requirements into working software, understanding systems end to end, and learning the engineering behind reliable applications."
      />
      <div className="bento-grid">
        {/* Box 01: Engineering & Analytical Skills */}
        <article className="bento-card bento-main">
          <div className="card-icon">
            <GraduationCap />
          </div>
          <span className="eyebrow">01 / BACKGROUND &amp; ANALYTICS</span>
          <h3>Software foundations, with a data-driven mindset.</h3>
          <p>
            I combine strong <strong>analytical problem-solving</strong> with end-to-end software
            engineering—transforming raw data into actionable insights using{' '}
            <strong>Python, Pandas, NumPy, and SQL</strong> while building scalable RESTful APIs
            and full-stack applications across the <strong>MERN</strong> and{' '}
            <strong>Flask / Django</strong> ecosystems.
          </p>
          <p style={{ marginTop: '0.75rem' }}>
            From statistical preprocessing, exploratory data analysis, and computer vision models
            (<strong>TensorFlow, OpenCV, scikit-learn</strong>) to query optimization and clean MVC
            architecture, I focus on building reliable, measurable systems backed by my{' '}
            <strong>MCA (8.08 CGPA)</strong> and{' '}
            <strong>Masai School &times; IIT Guwahati Data Science (8.9 CGPA)</strong> training.
          </p>
          <div className="mini-stat">
            <strong>MCA · 8.08</strong>
            <span>Osmania University (2025) · Data Science IIT-G Collab (8.9 CGPA)</span>
          </div>
        </article>

        {/* Box 02: Tech Stack */}
        <article id="stack" className="bento-card bento-stack">
          <div className="card-icon">
            <Code2 />
          </div>
          <span className="eyebrow">02 / FULL-STACK ARSENAL</span>
          <h3>Technologies I work with</h3>
          <div className="stack-groups">
            {stack.map(([name, items]) => (
              <div className="stack-group" key={name}>
                <span>{name}</span>
                <div className="tags">
                  {items.map((x) => (
                    <i key={x}>{x}</i>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* Box 03 (Second Box Below): TS ICET Rank 261 & UCEOU CSE Legacy */}
        <article className="bento-card bento-ai">
          <div className="card-icon">
            <Award />
          </div>
          <span className="eyebrow">03 / TS ICET &amp; UCEOU CSE</span>
          <h3>State Rank 261 · 112.7 Marks</h3>
          <p>
            Ranked in the <strong>top ~0.4%</strong> among ~70,000+ candidates in{' '}
            <strong>TS ICET 2023</strong> to join the prestigious{' '}
            <strong>
              Department of Computer Science &amp; Engineering, University College of Engineering,
              Osmania University (UCEOU)
            </strong>{' '}
            (est. 1929)—Telangana&apos;s oldest autonomous engineering institution.
          </p>
        </article>

        {/* Box 04: Location */}
        <article className="bento-card bento-location">
          <div className="card-icon">
            <MapPin />
          </div>
          <span className="eyebrow">04 / LOCATION</span>
          <h3>Hyderabad, India</h3>
          <p>Open to suitable opportunities and relocation.</p>
        </article>
      </div>
    </section>
  );
}
import SectionHeading from './SectionHeading';

const items = [
  {
    type: 'WORK',
    date: 'NOV 2025 — FEB 2026',
    role: 'Python Full Stack Developer Intern',
    org: 'Satyam Venture Engineering Services Pvt. Ltd.',
    place: 'Secunderabad / Hyderabad, India',
    points: [
      'Developed scalable backend and full-stack web applications using Python, Flask, and Django under modular MVC architecture.',
      'Designed and implemented secure RESTful APIs, optimized SQL queries, and managed CRUD operations on MySQL databases.',
      'Validated APIs with Postman, analyzed data using Pandas, NumPy, and Matplotlib, and collaborated in Agile sprints via Git/GitHub.',
    ],
  },
  {
    type: 'PROGRAMME',
    date: '2025 — 2026',
    role: 'Credit-Linked Data Science Professional Program (CGPA: 8.9)',
    org: 'Masai School (IIT Guwahati Collaboration)',
    place: 'India',
    points: [
      'Specialized in applied machine learning, data preprocessing, statistical modeling, and end-to-end AI deployment workflows.',
      'Built practical computer vision and predictive modeling pipelines using Python, scikit-learn, TensorFlow, and OpenCV.',
    ],
  },
  {
    type: 'EDUCATION',
    date: '2023 — 2025',
    role: 'Master of Computer Applications — MCA (CSE) · CGPA: 8.08',
    org: 'Department of Computer Science & Engineering, University College of Engineering, Osmania University (UCEOU)',
    place: 'Hyderabad, India',
    points: [
      'Secured State Rank 261 across Telangana in TS ICET with 112.7 marks to earn merit admission into UCEOU’s prestigious autonomous CSE department.',
      'Graduated in 2025 with an 8.08 CGPA, building strong core foundations in Data Structures, Algorithms, OOP, DBMS, Operating Systems, and Software Engineering.',
    ],
  },
  {
    type: 'EDUCATION',
    date: '2020 — 2023',
    role: 'Bachelor of Science — B.Sc. (MPCs) · CGPA: 8.33',
    org: 'Nagarjuna Government Degree College',
    place: 'Nalgonda, India',
    points: [
      'Graduated with an 8.33 CGPA, establishing strong analytical foundations in Mathematics, Physics, and Computer Science.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-shell section-pad">
      <SectionHeading
        eyebrow="THE JOURNEY / 05"
        title="Experience & education."
        copy="The milestones behind my engineering foundation and ongoing growth."
      />
      <div className="timeline">
        {items.map((x, i) => (
          <article className="timeline-item" key={x.role}>
            <div className="timeline-node">0{i + 1}</div>
            <div className="timeline-content">
              <div className="timeline-meta">
                <span>{x.type}</span>
                <time>{x.date}</time>
              </div>
              <h3>{x.role}</h3>
              <h4>{x.org}</h4>
              <p className="timeline-place">{x.place}</p>
              <ul>
                {x.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
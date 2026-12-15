import React from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Briefcase,
  GraduationCap,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

export default function Hero() {
  const coreStack = [
    'React.js',
    'Node.js',
    'Express',
    'MongoDB',
    'Python',
    'Django / Flask',
    'TensorFlow',
  ];

  const academics = [
    {
      degree: 'Credit-Linked Data Science Professional Program',
      specialization: 'Data Science',
      institution: 'Masai School (IIT Guwahati Collaboration)',
      duration: '2025 – 2026',
      cgpa: '8.9',
    },
    {
      degree: 'Master of Computer Applications (MCA — Dept. of CSE)',
      specialization: 'TS ICET State Rank 261 (112.7 Marks)',
      institution: 'University College of Engineering, Osmania University (Autonomous)',
      duration: '2023 – 2025',
      cgpa: '8.08',
    },
    {
      degree: 'Bachelor of Science (B.Sc. MPCs)',
      specialization: 'Maths, Physics, Computer Science',
      institution: 'Nagarjuna Government Degree College',
      duration: '2020 – 2023',
      cgpa: '8.33',
    },
  ];

  return (
    <section id="top" className="relative pt-32 pb-20 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Name, Value Proposition & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to Full-Stack &amp; Applied AI/ML Roles
          </div>

          <div className="space-y-3">
            <p className="text-indigo-400 font-semibold tracking-wide uppercase text-sm">
              Software Engineer &amp; Full-Stack Developer
            </p>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Anurag Ravula
            </h1>
            <h2 className="text-xl sm:text-2xl font-medium text-slate-300 leading-snug pt-1">
              Building scalable full-stack web applications and practical AI systems.
            </h2>
          </div>

          <p className="text-slate-400 text-base leading-relaxed max-w-xl">
            MCA graduate from Osmania University and Data Science alumnus (Masai &times; IIT
            Guwahati) with hands-on industry experience building RESTful APIs, MERN stack
            platforms, and computer vision models.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-lg shadow-indigo-600/25"
            >
              Explore my work
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-medium text-sm transition-all"
            >
              Get in touch
            </a>
          </div>

          {/* Social & Coding Profiles */}
          <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-slate-400">
            <a
              href="https://github.com/Anurag28-03"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href="https://leetcode.com/u/Anurag_Ravula_28/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-amber-400 transition-colors"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
              </svg>
              LeetCode
            </a>
          </div>
        </div>

        {/* Right Column: Clean Visual Profile & Credentials Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-slate-800/90 p-6 sm:p-7 shadow-2xl space-y-5">
            
            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div>
                <h3 className="text-white font-bold text-lg">Developer Snapshot</h3>
                <p className="text-slate-400 text-xs flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                  Hyderabad, India &bull; Immediate Joiner
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified
              </span>
            </div>

            {/* Experience */}
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">
                  Recent Experience
                </p>
                <p className="text-sm font-semibold text-white">Python Full Stack Intern</p>
                <p className="text-xs text-slate-400">
                  Satyam Venture Engineering Services (Nov 2025 – Feb 2026)
                </p>
              </div>
            </div>

            {/* Education List */}
            <div className="flex items-start gap-3.5 pt-1 border-t border-slate-800/60">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0 mt-1">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="space-y-2.5 w-full">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">
                  Education
                </p>
                {academics.map((edu) => (
                  <div key={edu.degree} className="border-l-2 border-indigo-500/40 pl-3">
                    <p className="text-xs font-semibold text-white leading-snug">{edu.degree}</p>
                    {edu.specialization && (
                      <p className="text-[11px] text-indigo-400 font-medium">
                        {edu.specialization}
                      </p>
                    )}
                    <p className="text-[11px] text-slate-400">
                      {edu.institution} &bull;{' '}
                      <span className="text-emerald-400 font-medium">CGPA: {edu.cgpa}</span> (
                      {edu.duration})
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Technologies */}
            <div className="pt-3 border-t border-slate-800/80">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-2.5">
                Core Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300 text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
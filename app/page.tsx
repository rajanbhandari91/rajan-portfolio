// Removed icon dependency for simplicity

export default function PersonalAcademicPortfolio() {
  const researchAreas = [
    "Aircraft Design and Optimization",
    "Advanced Air Mobility",
    "Electric and Hybrid-Electric Propulsion",
    "Flight Dynamics and Control",
    "Multidisciplinary Optimization",
    "Subscale Aircraft Prototyping and Testing",
  ];

  const experience = [
    {
      role: "Graduate Research Assistant",
      org: "Vehicle Systems, Dynamics, and Design Laboratory (VSDDL), Auburn University",
      period: "Jan 2022 – Present",
      points: [
        "Conducting doctoral dissertation research in aircraft design, electrified propulsion, and advanced configurations.",
        "Supporting research performed in collaboration with industry and government sponsors.",
      ],
    },
    {
      role: "Project Coordinator",
      org: "Mega Hydro and Engineering (P) Ltd., Nepal",
      period: "Aug 2019 – Nov 2021",
      points: [
        "Maintained cross-functional coordination across engineering departments.",
        "Performed hydrodynamics studies on gates and pipes used in hydropower plants.",
      ],
    },
  ];

  const projects = [
    {
      title: "Cargo-Carrying Autonomous STOL Configuration",
      period: "Nov 2024 – Present",
      description:
        "Design, optimization, and flight testing of a full-scale STOL aircraft with all-electric and hybrid-electric propulsion architectures, including propulsion bench testing and subscale flight validation.",
    },
    {
      title: "eVTOL Subscale Design and Flight Testing",
      period: "Oct 2022 – Present",
      description:
        "Sizing, trade studies, propulsion calibration, wind-tunnel propeller testing, and prototype development for lift-plus-cruise, tilt-wing, and vectored-thrust configurations.",
    },
    {
      title: "Conceptual Design and Optimization of AAM Aircraft",
      period: "Jan 2022 – Present",
      description:
        "Built geometry-integration and optimization workflows for full-scale eVTOL and advanced air mobility concepts, including multi-vehicle trade studies and subsystem sizing.",
    },
    {
      title: "Flight Simulation for Simplified Vehicle Operations",
      period: "Jan 2022 – Present",
      description:
        "Developed cockpit displays, autoflight panels, simulator environments, and handling-quality task arenas using FlightGear for simplified vehicle operations research.",
    },
  ];

  const awards = [
    "Outstanding Doctoral Student Award, Auburn University (2026)",
    "M.A. “Tony” McVeigh Scholarship, Vertical Flight Society (2026)",
    "GoAERO Stage 2 Competition Winner (2025)",
    "Best Poster Presentation, Aerospace Engineering, Auburn University (Spring 2025)",
    "NASA U.S. University Innovation Award, GoAERO Stage 1 (2025)",
    "Barry J. Baskett Scholarship, Vertical Flight Society (2024)",
    "VFS Design Build Vertical Flight Competition Winner (2023)",
  ];

  const journalPapers = [
    "Optimization of Lift-Plus-Cruise VTOL Aircraft with Electrified Propulsion — AIAA Journal of Aircraft (2024)",
    "Piloted Simulation-Based Assessment of Simplified Vehicle Operations for Urban Air Mobility — AIAA Journal of Aerospace Information Systems (2024)",
    "Flight Testing a Trajectory Control System on a Subscale Transitioning VTOL Aircraft — AIAA Journal of Guidance, Control, and Dynamics (2025)",
  ];

  const conferencePapers = [
    "Multiscale Design and Optimization of a VTOL Aircraft for Disaster Relief — VFS Transformative Vertical Flight 2026",
    "Probabilistic Optimization of a Hybrid-Electric Canard-Wing General Aviation Aircraft — AIAA SCITECH 2026",
    "Sizing and Optimization of a Subscale VTOL Aircraft with COTS Components using the PEACE Framework — AIAA AVIATION 2025",
    "Sizing and Analysis of VTOL Configurations for Mars and Titan using the PEACE Framework — AIAA AVIATION 2025",
    "Sizing and Optimization of Multiple eVTOL Configurations for Urban Air Mobility Applications — AIAA SCITECH 2025",
    "Integrated Vehicle and Subsystems Sizing and Optimization for Advanced Air Mobility Aircraft — AIAA SCITECH 2024",
  ];

  const skills = [
    "MATLAB / Simulink",
    "Python",
    "FlightGear",
    "X-Plane",
    "SolidWorks",
    "AC3D",
    "LaTeX",
    "Wind tunnel testing",
    "Motor-propeller testing",
    "Battery testing",
    "Subscale aircraft assembly",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Rajan Bhandari</h1>
            <p className="text-sm text-slate-600">Aerospace Engineering PhD Candidate</p>
          </div>
          <nav className="hidden gap-6 text-sm text-slate-700 md:flex">
            <a href="#about" className="hover:text-slate-950">About</a>
            <a href="#research" className="hover:text-slate-950">Research</a>
            <a href="#projects" className="hover:text-slate-950">Projects</a>
            <a href="#publications" className="hover:text-slate-950">Publications</a>
            <a href="#awards" className="hover:text-slate-950">Awards</a>
            <a href="#contact" className="hover:text-slate-950">Contact</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1.35fr_0.95fr] md:py-28">
        <div>
          <div className="mb-5 inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700">
            Auburn University • Advanced Air Mobility • Electric Propulsion
          </div>
          <h2 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-950 md:text-6xl md:leading-[1.05]">
            Designing next-generation aircraft with electrified propulsion.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            I am a PhD student in Aerospace Engineering at Auburn University working on aircraft design,
            multidisciplinary optimization, flight dynamics, and electric propulsion. My research combines
            design, simulation, controls, and prototyping for advanced air mobility and other novel aircraft
            configurations.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:rzb0109@auburn.edu"
              className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
            >
              Contact Me
            </a>
            <a
              href="#publications"
              className="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
            >
              View Publications
            </a>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex items-center gap-3 text-slate-800">
              
              <span className="font-medium">Education</span>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              PhD in Aerospace Engineering, Auburn University<br />
              Expected July 2027
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              MS in Aerospace Engineering, Auburn University<br />
              GPA: 3.9 / 4.0
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex items-center gap-3 text-slate-800">
              
              <span className="font-medium">Core Focus</span>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Advanced aircraft design, electrified propulsion, mission analysis, subscale validation, and control-oriented simulation.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex items-center gap-3 text-slate-800">
              
              <span className="font-medium">Highlights</span>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Outstanding Doctoral Student Award, VFS scholarships, GoAERO winner, and multiple peer-reviewed journal and conference publications.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-8">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 md:p-10">
          <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">About</h3>
          <p className="mt-4 max-w-4xl text-base leading-8 text-slate-600">
            I am passionate about aircraft design, multidisciplinary optimization, flight dynamics, and electric propulsion.
            My work spans conceptual sizing of novel aircraft, simulation of advanced configurations, control-oriented modeling,
            and bench-level as well as flight-test validation. I aim to contribute to the aviation community through rigorous,
            practical engineering research that bridges design and implementation.
          </p>
        </div>
      </section>

      <section id="research" className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Research Areas</h3>
            <p className="mt-2 text-slate-600">Main themes across design, simulation, controls, and testing.</p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {researchAreas.map((area) => (
            <div key={area} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="font-medium text-slate-900">{area}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              
              <h3 className="text-2xl font-semibold tracking-tight">Experience</h3>
            </div>
            <div className="mt-6 space-y-6">
              {experience.map((item) => (
                <div key={item.role}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="font-semibold text-slate-900">{item.role}</h4>
                      <p className="text-sm text-slate-600">{item.org}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{item.period}</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600">
                    {item.points.map((point) => (
                      <li key={point}>• {point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              
              <h3 className="text-2xl font-semibold tracking-tight">Skills</h3>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span key={skill} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-14">
        <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Selected Projects</h3>
        <p className="mt-2 text-slate-600">Representative research and engineering work.</p>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <div key={project.title} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h4 className="max-w-xl text-xl font-semibold tracking-tight text-slate-900">{project.title}</h4>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{project.period}</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="publications" className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8">
            <h3 className="text-2xl font-semibold tracking-tight">Journal Publications</h3>
            <div className="mt-6 space-y-4">
              {journalPapers.map((paper) => (
                <div key={paper} className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-700">
                  {paper}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8">
            <h3 className="text-2xl font-semibold tracking-tight">Selected Conference Papers</h3>
            <div className="mt-6 space-y-4">
              {conferencePapers.map((paper) => (
                <div key={paper} className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-700">
                  {paper}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="awards" className="mx-auto max-w-6xl px-6 py-14">
        <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Awards & Recognition</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {awards.map((award) => (
            <div key={award} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm leading-7 text-slate-700">{award}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-[2rem] bg-slate-950 p-8 text-white md:p-10">
          <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Contact</h3>
          <p className="mt-3 max-w-2xl text-slate-300 leading-8">
            Feel free to reach out for research collaboration, academic discussions, or industry opportunities related to aircraft design, simulation, and electrified propulsion.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <a href="mailto:rzb0109@auburn.edu" className="rounded-3xl bg-white/5 p-4 transition hover:bg-white/10">
              <div className="flex items-center gap-3 text-slate-300"> Email</div>
              <p className="mt-2 text-sm text-white">rzb0109@auburn.edu</p>
            </a>
            <div className="rounded-3xl bg-white/5 p-4">
              <div className="flex items-center gap-3 text-slate-300"> Location</div>
              <p className="mt-2 text-sm text-white">Auburn, Alabama</p>
            </div>
            <a href="https://www.linkedin.com/in/rajan-bhandari-4681b6a9" target="_blank" rel="noreferrer" className="rounded-3xl bg-white/5 p-4 transition hover:bg-white/10">
              <div className="flex items-center gap-3 text-slate-300"> LinkedIn</div>
              <p className="mt-2 text-sm text-white">View profile</p>
            </a>
            <a href="https://scholar.google.com/citations?user=RTThxIsAAAAJ&hl=en&oi=ao" target="_blank" rel="noreferrer" className="rounded-3xl bg-white/5 p-4 transition hover:bg-white/10">
              <div className="flex items-center gap-3 text-slate-300"> Google Scholar</div>
              <p className="mt-2 text-sm text-white">View publications</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

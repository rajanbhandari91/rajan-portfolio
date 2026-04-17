// Removed icon dependency for simplicity
import Image from "next/image";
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
  'M.A. "Tony" McVeigh Scholarship, Vertical Flight Society (2026)',
  "GoAERO Stage 2 Competition Winner (2025)",
  "Best Poster Presentation, Aerospace Engineering, Auburn University (Spring 2025)",
  "NASA U.S. University Innovation Award, GoAERO Stage 1 (2025)",
  "Barry J. Baskett Scholarship, Vertical Flight Society (2024)",
  "Best Poster Presentation, Aerospace Engineering, Auburn University (Fall 2023)",
  "VFS Design Build Vertical Flight Competition Winner (2023)",
];

  const journalPapers = [
    {
      citation:
        'Bhandari, R., Mishra, A.A., and Chakraborty, I., "Optimization of Lift-Plus-Cruise VTOL Aircraft with Electrified Propulsion," AIAA Journal of Aircraft, Article in Advance, Jan 18, 2024.',
      doi: "10.2514/1.C037343",
      url: "https://doi.org/10.2514/1.C037343",
    },
    {
      citation:
        'Chakraborty, I., Comer, A., Bhandari, R., Putra, S.H., Mishra, A.A., Schaller, R., Sizoo, D., and McGuire, R., "Piloted Simulation-Based Assessment of Simplified Vehicle Operations for Urban Air Mobility," AIAA Journal of Aerospace Information Systems, Article in Advance, Jan 17, 2024.',
      doi: "10.2514/1.I011249",
      url: "https://doi.org/10.2514/1.I011249",
    },
    {
      citation:
        'Comer, A., Chakraborty, I., Putra, S.H., Bhandari, R., Kunwar, B., and Davis, B., "Flight Testing a Trajectory Control System on a Subscale Transitioning VTOL Aircraft," AIAA Journal of Guidance, Control, and Dynamics, Oct 14, 2025.',
      doi: "10.2514/1.G009060",
      url: "https://doi.org/10.2514/1.G009060",
    },
  ];

  const conferencePapers = [
    {
      citation:
        'Bhandari, R. and Chakraborty, I., "Multiscale Design and Optimization of a VTOL Aircraft for Disaster Relief," VFS Transformative Vertical Flight 2026, San Jose, CA, January 27–29, 2026.',
      doi: null,
      url: null,
    },
    {
      citation:
        'Bhandari, R., Kunwar, B., and Chakraborty, I., "Probabilistic Optimization of a Hybrid-Electric Canard-Wing General Aviation Aircraft," AIAA SCITECH 2026, Orlando, FL, Jan 12–17, 2026.',
      doi: "AIAA 2026-1300",
      url: "https://doi.org/10.2514/6.2026-1300",
    },
    {
      citation:
        'Bhandari, R., Davis, B.M., Putra, S.H., and Chakraborty, I., "Sizing and Optimization of a Subscale VTOL Aircraft with COTS Components using the PEACE Framework," AIAA AVIATION 2025, Las Vegas, NV, July 21–25, 2025.',
      doi: "AIAA-2025-3699",
      url: "https://doi.org/10.2514/6.2025-3699",
    },
    {
      citation:
        'Bhandari, R., Chakraborty, I., and Cornelius, J.K., "Sizing and Analysis of VTOL Configurations for Mars and Titan using the PEACE Framework," AIAA AVIATION 2025, Las Vegas, NV, July 21–25, 2025.',
      doi: "AIAA-2025-3700",
      url: "https://doi.org/10.2514/6.2025-3700",
    },
    {
      citation:
        'Chakraborty, I., Mishra, A.A., and Bhandari, R., "Sizing and Analysis of a Hybrid-Electric Single Main Rotor NOTAR Helicopter using the PEACE Framework," AIAA AVIATION 2025, Las Vegas, NV, July 21–25, 2025.',
      doi: "AIAA-2025-3701",
      url: "https://doi.org/10.2514/6.2025-3701",
    },
    {
      citation:
        'Davis, B., Bhandari, R., and Chakraborty, I., "Development and Testing of a Hybrid Electric Propulsion Architecture for Subscale eVTOL," AIAA SCITECH 2025, Orlando, FL, Jan 6–10, 2025.',
      doi: "AIAA-2025-2707",
      url: "https://doi.org/10.2514/6.2025-2707",
    },
    {
      citation:
        'Bhandari, R. and Chakraborty, I., "Sizing and Optimization of Multiple eVTOL Configurations for Urban Air Mobility Applications," AIAA SCITECH 2025, Orlando, FL, Jan 6–10, 2025.',
      doi: "AIAA-2025-1434",
      url: "https://doi.org/10.2514/6.2025-1434",
    },
    {
      citation:
        'Comer, A., Chakraborty, I., Putra, S.H., Bhandari, R., Kunwar, B., and Davis, B., "Flight Testing of a Simplified Vehicle Operations Flight Control System on a Subscale Lift-Plus-Cruise Unmanned Air Vehicle," AIAA AVIATION 2024, Las Vegas, NV, Jul 29 – Aug 2, 2024.',
      doi: "AIAA-2024-4563",
      url: "https://doi.org/10.2514/6.2024-4563",
    },
    {
      citation:
        'Comer, A., Chakraborty, I., Kovryzhenko, Y., Taheri, E., Putra, S.H., Bhandari, R., and Kunwar, B., "Flight Testing of Explicit Model-Following Trajectory Control System for Lift-Plus-Cruise and Tilt-Wing Configurations," VFS Forum 80, Montreal, Canada, May 7–9, 2024.',
      doi: "F-0080-2024-1306",
      url: null,
    },
    {
      citation:
        'Comer, A., Bhandari, R., Putra, S.H., and Chakraborty, I., "Design, Control Law Development, and Flight Testing of a Subscale Lift-Plus-Cruise Aircraft," AIAA SCITECH 2024, Orlando, FL, Jan 8–12, 2024.',
      doi: "AIAA-2024-2644",
      url: "https://doi.org/10.2514/6.2024-2644",
    },
    {
      citation:
        'Bhandari, R., Putra, S.H., and Chakraborty, I., "Integrated Vehicle and Subsystems Sizing and Optimization for Advanced Air Mobility Aircraft," AIAA SCITECH 2024, Orlando, FL, Jan 8–12, 2024.',
      doi: "AIAA-2024-1085",
      url: "https://doi.org/10.2514/6.2024-1085",
    },
    {
      citation:
        'Kunwar, B., Mishra, A.A., Bhandari, R., and Chakraborty, I., "Sizing and Analysis of an Advanced Air Mobility Aircraft Using Parametric Aero-Propulsive Model," AIAA AVIATION 2023, San Diego, CA, June 12–16, 2023.',
      doi: "AIAA-2023-3662",
      url: "https://doi.org/10.2514/6.2023-3662",
    },
    {
      citation:
        'Bhandari, R., Mishra, A.A., and Chakraborty, I., "Genetic Algorithm Optimization of Lift-Plus-Cruise VTOL Aircraft with Electrified Propulsion," AIAA SCITECH 2023, National Harbor, MD, Jan 23–27, 2023.',
      doi: "AIAA-2023-0398",
      url: "https://doi.org/10.2514/6.2023-0398",
    },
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

  const PaperCard = ({ paper, index }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-700">
      <span className="mr-2 font-semibold text-slate-400">{index + 1}.</span>
      {paper.citation}
      {paper.doi && (
        <div className="mt-2">
          {paper.url ? (
            <a
              href={paper.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-xs font-medium text-blue-700 transition hover:bg-blue-100 hover:text-blue-900"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-3 w-3 flex-shrink-0"
              >
                <path
                  fillRule="evenodd"
                  d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75v-4a.75.75 0 011.5 0v4A2.25 2.25 0 0112.75 17h-8.5A2.25 2.25 0 012 14.75v-8.5A2.25 2.25 0 014.25 4h5a.75.75 0 010 1.5h-5z"
                  clipRule="evenodd"
                />
                <path
                  fillRule="evenodd"
                  d="M6.194 12.753a.75.75 0 001.06.053L16.5 4.44v2.81a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75h-4.5a.75.75 0 000 1.5h2.553l-9.056 8.194a.75.75 0 00-.053 1.06z"
                  clipRule="evenodd"
                />
              </svg>
              {paper.doi}
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-xs font-medium text-slate-500">
              {paper.doi}
            </span>
          )}
        </div>
      )}
    </div>
  );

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

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-28">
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

        <div className="flex justify-center md:justify-end">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-lg">
            <Image
              src="/Rajan.jpg"
              alt="Rajan Bhandari"
              width={300}
              height={350}
              className="h-auto w-[280px] rounded-[1.5rem] object-cover md:w-[340px]"
              priority
            />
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
        <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Publications</h3>
        <p className="mt-2 text-slate-600">
          Click the DOI badge on any paper to view it on the publisher's website.
        </p>

        <div className="mt-8">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8">
            <div className="flex items-center justify-between">
              <h4 className="text-xl font-semibold tracking-tight">Journal Publications</h4>
              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                {journalPapers.length} papers
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {journalPapers.map((paper, i) => (
                <PaperCard key={i} paper={paper} index={i} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8">
            <div className="flex items-center justify-between">
              <h4 className="text-xl font-semibold tracking-tight">Conference Publications</h4>
              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                {conferencePapers.length} papers
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {conferencePapers.map((paper, i) => (
                <PaperCard key={i} paper={paper} index={i} />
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
              <div className="flex items-center gap-3 text-slate-300">Email</div>
              <p className="mt-2 text-sm text-white">rzb0109@auburn.edu</p>
            </a>
            <div className="rounded-3xl bg-white/5 p-4">
              <div className="flex items-center gap-3 text-slate-300">Location</div>
              <p className="mt-2 text-sm text-white">Auburn, Alabama</p>
            </div>
            <a href="https://www.linkedin.com/in/rajan-bhandari-4681b6a9" target="_blank" rel="noreferrer" className="rounded-3xl bg-white/5 p-4 transition hover:bg-white/10">
              <div className="flex items-center gap-3 text-slate-300">LinkedIn</div>
              <p className="mt-2 text-sm text-white">View profile</p>
            </a>
            <a href="https://scholar.google.com/citations?user=RTThxIsAAAAJ&hl=en&oi=ao" target="_blank" rel="noreferrer" className="rounded-3xl bg-white/5 p-4 transition hover:bg-white/10">
              <div className="flex items-center gap-3 text-slate-300">Google Scholar</div>
              <p className="mt-2 text-sm text-white">View publications</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
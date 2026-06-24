export type Experience = {
  role: string;
  organization: string;
  period: string;
  responsibilities: string[];
};

export type Education = {
  institution: string;
  degree: string;
  period: string;
  details: string[];
};

export type SkillGroup = {
  group: string;
  items: string[];
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  visualLabel: string;
};

export const profile = {
  name: "Michał Węc",
  title: "Mechanical & Thermal Engineer | Superconducting Systems | ANSYS | Numerical Modelling",
  heroTagline:
    "Nuclear Power Engineering M.Sc. student focused on thermal analysis, superconducting systems, heat transfer and multiphysics modelling for advanced engineering and high-technology research environments.",
  about:
    "Michał Węc is a mechanical and thermal engineering-focused M.Sc. student in Nuclear Power Engineering. He currently works on superconducting systems analysis, heat transfer and multiphysics modelling. He has experience with ANSYS, Python, engineering calculations and technical design documentation. His professional interests include nuclear engineering, thermal-fluid simulations, superconducting magnets, quench-related analysis and advanced engineering environments such as large-scale research facilities.",
  focusAreas: [
    "Thermal analysis",
    "Superconducting systems",
    "Heat transfer",
    "Multiphysics modelling",
    "ANSYS workflows",
    "CAD/CAE documentation",
  ],
  heroMetrics: [
    { label: "Current track", value: "Nuclear Power Engineering M.Sc." },
    { label: "Engineering focus", value: "Thermal-fluid and superconducting systems" },
    { label: "Toolchain", value: "ANSYS, Python, MATLAB, CAD" },
  ],
};

export const experiences: Experience[] = [
  {
    role: "Engineering Analyst",
    organization:
      "The Henryk Niewodniczański Institute of Nuclear Physics, Polish Academy of Sciences — IFJ PAN, Kraków",
    period: "March 2026 – Present",
    responsibilities: [
      "Numerical modelling and analysis of superconducting systems, including CICC conductors and superconducting magnets.",
      "Helium flow distribution, mass flow and pressure drop calculations.",
      "Heat transfer simulations and thermal stability analysis, including quench and Tcs-related analysis.",
      "Evaluation of conductor behaviour under varying magnetic field conditions.",
      "Multiphysics simulations involving thermal, fluid and electromagnetic coupling.",
      "Data analysis, post-processing and validation of simulation results.",
      "Tools: ANSYS Fluent, ANSYS Mechanical, CryoSoft/THEA, MATLAB, Python.",
    ],
  },
  {
    role: "Engineering Design Office Assistant — Part-Time",
    organization: "ALIT Sp. z o.o., Kraków",
    period: "September 2025 – March 2026",
    responsibilities: [
      "Preparation of technical documentation and engineering drawings for industrial systems.",
      "2D/3D modelling using CAD tools such as AutoCAD and IronCAD.",
      "Mechanical design workflows aligned with CATIA-based environments.",
      "Support in design processes from concept to detailed design stage.",
      "Work with technical requirements, tolerancing and engineering standards.",
      "Collaboration with engineers during design development and documentation processes.",
    ],
  },
];

export const education: Education[] = [
  {
    institution: "Cracow University of Technology",
    degree: "Master’s Degree: Nuclear Power Engineering",
    period: "February 2025 – Present",
    details: [
      "Master’s thesis: Thermal balance analysis of a PWR fuel rod in steady-state conditions.",
      "Development of an independent 1D heat transfer model in Python.",
      "Parametric calculations and sensitivity analysis.",
      "Thermal and flow simulations using ANSYS Fluent and ANSYS Thermal.",
    ],
  },
  {
    institution: "Cracow University of Technology",
    degree: "Bachelor’s Degree: Power Engineering",
    period: "October 2021 – February 2025",
    details: ["Focus on thermal systems, power engineering and energy conversion."],
  },
];

export const skills: SkillGroup[] = [
  {
    group: "Simulation & CAE",
    items: [
      "ANSYS Fluent",
      "ANSYS Mechanical",
      "ANSYS Thermal",
      "CryoSoft / THEA",
      "Multiphysics modelling",
      "Thermal-fluid analysis",
    ],
  },
  {
    group: "Programming & Numerical Tools",
    items: [
      "Python",
      "MATLAB",
      "Numerical modelling",
      "Data analysis",
      "Post-processing",
      "Validation of simulation results",
    ],
  },
  {
    group: "Engineering",
    items: [
      "Heat transfer analysis",
      "Superconducting systems",
      "Quench-related analysis",
      "Helium flow calculations",
      "Pressure drop calculations",
      "Engineering calculations",
      "Technical documentation",
    ],
  },
  {
    group: "CAD & Design",
    items: [
      "AutoCAD",
      "IronCAD",
      "2D/3D modelling",
      "Technical drawings",
      "Tolerancing",
      "Engineering standards",
      "CATIA-based workflow awareness",
    ],
  },
  {
    group: "Languages",
    items: ["Polish: Native", "English: B2 / Upper-intermediate", "French: A1 / Beginner"],
  },
];

export const projects: Project[] = [
  {
    title: "PWR Fuel Rod Thermal Balance Model",
    description:
      "Independent 1D steady-state heat transfer model of a PWR fuel rod developed in Python as part of the Master’s thesis. The model focuses on temperature distribution across fuel, gap and cladding regions, parametric calculations and sensitivity analysis.",
    tags: ["Python", "Heat Transfer", "PWR", "Nuclear Fuel", "Sensitivity Analysis"],
    visualLabel: "Thermal profile placeholder",
  },
  {
    title: "Superconducting Magnet and CICC Conductor Analysis",
    description:
      "Numerical modelling workflow for superconducting systems, including conductor behaviour, helium flow distribution, pressure drop calculations, thermal stability and quench-related analysis.",
    tags: ["Superconducting Magnets", "CICC", "Quench", "ANSYS", "THEA", "CryoSoft"],
    visualLabel: "CICC and magnet diagram placeholder",
  },
  {
    title: "Thermal-Fluid Simulation in ANSYS",
    description:
      "Thermal and flow simulations using ANSYS Fluent, Mechanical and Thermal tools, including boundary condition definition, numerical result interpretation, validation and technical reporting.",
    tags: ["ANSYS Fluent", "ANSYS Mechanical", "CFD", "Thermal Analysis", "Validation"],
    visualLabel: "CFD result placeholder",
  },
  {
    title: "Industrial CAD and Technical Documentation",
    description:
      "Engineering documentation and CAD modelling for industrial systems, including 2D/3D modelling, drawings, tolerancing, material-related documentation and support across design stages.",
    tags: ["AutoCAD", "IronCAD", "CAD", "Technical Drawings", "Engineering Standards"],
    visualLabel: "CAD documentation placeholder",
  },
];

export const contact = {
  heading: "Let’s Connect",
  intro:
    "I am open to engineering opportunities, research collaborations and advanced technical projects related to thermal analysis, nuclear engineering, superconducting systems, numerical modelling and CAD/CAE workflows.",
  email: "michal.wec@proton.me",
  phone: "+48 737 374 059",
  linkedIn: "linkedin.com/in/michal-wec-nuclear",
};
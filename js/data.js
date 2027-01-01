// ===== EDIT THIS FILE: all site content lives here. =====
window.SITE = {
  name: "Dylan J. Frank",
  handle: "dyl-frank",
  intro: [
    "Hi! I'm a Ph.D. student at Notre Dame. I like working out how radiation moves through matter, mostly by writing code to simulate it, and I also work at Lawrence Livermore National Laboratory.",
    "This is where I share things I've made: code, write-ups, slides and pictures. If something here interests you, send me a note."
  ],
  photo: "assets/images/profile.jpeg",
  resume: "assets/resume.pdf",

  projects: [
    { title: "RaizerBlade", id: "raizerblade", summary: "1D radiation hydrodynamics code for near-relativistic material speeds.",
      details: ["RaizerBlade solves radiation by discrete ordinates and hydrodynamics on a Lagrangian mesh, using high-order finite elements (MFEM), in planar or spherical geometry.", "It was used to compare material motion treatments against a semi-analytic benchmark: no correction, two isotropic closures, and an angle-resolved Doppler correction. The angle-resolved form was significantly more accurate than the isotropic ones."], org: "LLNL · Design Physics · 2026",
      desc: "1D deterministic radiation hydrodynamics code for flows at near-relativistic material speeds. I built the thermal radiative transport solver and its coupling to the hydrodynamics solver. I derived a Doppler-shift approximation that reduces error relative to previously published methods, along with an angular aberration approximation that identifies when that term can be neglected.",
      tags: ["Radiation hydrodynamics", "Discrete ordinates", "Transport"], image: "assets/images/thumbs/raizerblade.png", repo: "", demo: "",
      files: [
        { label: "paper", url: "assets/papers/ANS_MC.pdf" },
        { label: "poster", url: "assets/presentations/LLNL_POSTER_2026.pdf" },
        { label: "slides", url: "assets/presentations/LLNL_PRESENTATION_2026.pdf" } ] },
    { title: "Generative Monte Carlo: Radiation Hydrodynamics and Curvilinear Coordinates", id: "generative-mc", summary: "Skipping Monte Carlo random walks, now with radiation hydrodynamics and curvilinear coordinates.", org: "Notre Dame · Ph.D. research · 2026–",
      desc: "Learned particle-walk skipping: a generative model replaces many Monte Carlo random-walk steps with a single sampled jump.",
      details: ["I added radiation hydrodynamics to generative Monte Carlo, so the radiation and the moving material are simulated together and the method is no longer limited to radiation alone.", "It also works in curvilinear coordinates."],
      movies: [
        { src: "assets/movies/capsule_gmc.mp4", caption: "Capsule simulation with generative Monte Carlo (GMC-IMF, 200k particles). Temperature on the left, density on the right." },
        { src: "assets/movies/capsule_imc.mp4", caption: "The same problem with implicit Monte Carlo (IMC, 200k particles), for comparison." } ],
      tags: ["Monte Carlo", "Generative models", "ML"], image: "assets/images/thumbs/generative-mc.png", repo: "", demo: "" },
    { title: "Last Breath Reactor", id: "last-breath", summary: "Heavy-water reactor that reuses spent PWR fuel without reprocessing.",
      details: ["Heavy water's very low neutron absorption makes it possible to reach criticality on deeply depleted fuel. A lattice pitch of 6 cm was chosen from an OpenMC parameter sweep.", "Spent rods are depleted unevenly along their length. Fresh UO₂ rods with graded enrichment, placed at 25 of 225 positions per assembly, flatten the depletion profile and allow the design to reach 60.1 GWd/t.", "The analysis combined Serpent depletion, ANSYS Fluent thermal hydraulics and MOOSE thermomechanics."], org: "Texas A&M · Senior design · 2026",
      desc: "Heavy-water reactor concept that reuses spent PWR fuel without decladding or reprocessing, extracting about 15 MWd/kgHM of additional energy while cutting per-assembly ²³⁹Pu by 37%. I was team captain and led the neutronics design.",
      tags: ["OpenMC", "Serpent", "Reactor design", "Spent fuel"], image: "assets/images/thumbs/last-breath.png", figures: [
        { src: "assets/images/figures/last-breath-power.png", caption: "Power distribution with the fueled power inverter rods." },
        { src: "assets/images/figures/last-breath-pu.png", caption: "Plutonium mass by grade against burnup." } ],
      repo: "https://github.com/dyl-frank/SeniorDesignFinalReport", demo: "",
      files: [
        { label: "report", url: "assets/papers/SeniorDesignFinalReport.pdf" },
        { label: "slides", url: "assets/presentations/ANS_FINAL.pdf" } ] },
    { title: "Tōhoku Tsunami Simulation & Uncertainty Quantification", id: "tsunami", summary: "Simulating the 2011 tsunami and how source uncertainty affects it.",
      details: ["The initial sea surface comes from an Okada model of the fault. It is evolved with a second-order MUSCL finite-volume shallow-water solver over ETOPO1 bathymetry.", "Uncertainty in the earthquake source was propagated with 50,000 Monte Carlo runs and compared with polynomial chaos expansion. Fault width and potency matter most for maximum wave height, and position across the fault for arrival time.", "Observed crests at the buoys and coastal gauges were higher and arrived earlier than predicted, so the model supports deep-ocean propagation more than coastal heights."], org: "Notre Dame · CFD final project · 2026",
      desc: "Second-order finite-volume shallow-water simulation of the 2011 Tōhoku tsunami, checked against ocean buoy records. Monte Carlo and polynomial chaos analysis shows how uncertainty in the earthquake source affects wave height and arrival time. Team project with S. Harder and W. Lewis.",
      tags: ["Tsunami modeling", "Uncertainty quantification", "Shallow water", "Finite volume"], image: "assets/images/thumbs/tsunami.png", figures: [
        { src: "assets/images/figures/tsunami-initial.png", caption: "Initial sea surface height after the rupture." },
        { src: "assets/images/figures/tsunami-45min.png", caption: "Sea surface 45 minutes after the rupture." },
        { src: "assets/images/figures/tsunami-dart.png", caption: "Model (red) against observations at two DART buoys." } ],
      repo: "https://github.com/dyl-frank/FV_code", demo: "", video: "ZpsSJVPCbwU",
      files: [
        { label: "report", url: "assets/papers/CFD_Project.pdf" },
        { label: "slides", url: "assets/presentations/CFD_Final_Presentation.pdf" } ] },
    { title: "PCE Surrogates & Sensitivity Analysis for OpenMC", id: "pce-sensitivity", summary: "Polynomial chaos surrogates for Monte Carlo neutronics simulations.", org: "Texas A&M · NUEN 430 · 2025",
      desc: "Polynomial chaos expansion surrogates for uncertainty quantification and sensitivity analysis of OpenMC simulations, applied to xenon-135 buildup in a fuel pin and to the PU-MET-FAST-006 critical benchmark. Team project with A. J. Olive.",
      details: ["The surrogates reached prediction errors below 0.1% and run roughly 1000 times faster than direct OpenMC simulation.", "Core radius was the dominant parameter for criticality, and burnup time for xenon dynamics."],
      tags: ["OpenMC", "Uncertainty quantification", "Polynomial chaos"], image: "assets/images/thumbs/pce-sensitivity.png",
      figures: [
        { src: "assets/images/figures/pce-convergence.png", caption: "Error against number of samples for each polynomial order (xenon case)." },
        { src: "assets/images/figures/pce-error.png", caption: "Error against polynomial order (critical benchmark)." } ],
      repo: "https://github.com/dyl-frank/PCE_Sensitivity_Analy", demo: "",
      files: [{ label: "report", url: "assets/papers/PCE_Sensitivity.pdf" }] },
    { title: "Locating Nuclear Material in Gloveboxes", id: "glovebox", summary: "Locating and quantifying material with six neutron detectors.", org: "Texas A&M CNSSPI · 2022–2025",
      desc: "Point-kernel method that localizes nuclear material to within 10 cm and quantifies it to within 5% using six ³He neutron counters. The Python framework handles complex facility geometries. Recipient of the INMM Student Paper Award.",
      tags: ["Python", "Inverse problems", "Nuclear safeguards"], image: "assets/images/thumbs/glovebox.png", repo: "", demo: "",
      files: [
        { label: "paper", url: "assets/papers/INMM2024.pdf" },
        { label: "poster", url: "assets/presentations/INMM_POSTER.pdf" } ] },
    { title: "Thermal Radiative Transport with BDF2", id: "bdf2-trt", summary: "Higher-order time integration for thermal radiative transport.", org: "LLNL Global Security / Texas A&M",
      desc: "C++ thermal radiative transport code comparing semi- and fully implicit time integration, extended with a BDF2 discretization I derived for the nonlinear equation. Advised by Dr. Jim Morel.",
      tags: ["C++", "Numerical methods", "Time integration"], image: "assets/images/thumbs/bdf2-trt.png", repo: "", demo: "",
      files: [
        { label: "notes", url: "assets/papers/BDF2_TRT_Nonuniform.pdf" } ] },
    { title: "Proliferation-Resistant Thorium Reactor", id: "thorium-reactor", summary: "A thorium reactor and fuel cycle that is unattractive for weapons use.", org: "LLNL Global Security · 2024–2026",
      desc: "Thorium reactor designed in Serpent and MCNP with a fuel cycle unattractive for weapons use. Includes an AI-driven depletion solver that shapes neutron flux profiles, and an NJOY extension in Fortran that converts the JENDL-4.0/HE library to ACE format for spallation-neutron simulation.",
      tags: ["Serpent", "MCNP", "NJOY", "Fortran", "ML"], image: "assets/images/thumbs/thorium-reactor.png", repo: "", demo: "" },
    { title: "Ion-Beam Interaction Neural Networks", id: "ion-beam", summary: "Neural networks that predict where an ion beam hits its target.", org: "LLNL Design Physics · 2024",
      desc: "PyTorch networks that predict where an ion beam interacts with its target, trained on experimental and Geant4 data. They reduce L2 error relative to linear interpolation between beam entrance and exit.",
      tags: ["PyTorch", "Geant4", "Surrogate models"], image: "assets/images/thumbs/ion-beam.png", repo: "", demo: "",
      files: [
        { label: "poster", url: "assets/presentations/LLNL_POSTER_2024.pdf" } ] },
    { title: "HPGe Detector Modeling & Spectral Analysis", id: "hpge-detector", summary: "Comparing simulated and measured gamma spectra.", org: "LANL NEN-1 · 2023",
      desc: "MCNP model of an HPGe gamma spectroscopy detector, plus a Python package that quantifies simulation-to-experiment discrepancies in gamma spectra.",
      tags: ["MCNP", "Python", "Gamma spectroscopy"], image: "assets/images/thumbs/hpge-detector.png", repo: "", demo: "" },
    { title: "High-Frequency Scattering with Ray Methods", id: "asymptotics", summary: "Asymptotics of short-wavelength scattering by a convex obstacle.", org: "Course project · 2026",
      desc: "Asymptotic description of short-wavelength scattering by a smooth convex obstacle: geometric optics, Fock layers and creeping waves, compared with the exact solution for a disk.",
      tags: ["Asymptotics", "Wave scattering"], image: "assets/images/thumbs/asymptotics.png", repo: "", demo: "",
      files: [
        { label: "paper", url: "assets/papers/Asymptotics_Final_Project.pdf" } ] }
  ],

  contact: {
    email: "frankdylanj@outlook.com",
    github: "https://github.com/dyl-frank",
    linkedin: "",   // TODO
    scholar: "",    // TODO
    twitter: ""
  }
};

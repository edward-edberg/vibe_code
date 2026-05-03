export const siteConfig = {
  name: "Edward Edberg Halim",
  shortName: "Edward",
  title: "PhD Student in Computer Science",
  institution: "University of Wisconsin - Madison",
  email: "edwardedberg@cs.wisc.edu",
  website: "edwardedberg.com",
  bio: `I'm a PhD student in Computer Science at the University of Wisconsin–Madison,
  where I explore the intersection of Machine Learning and Computer Systems.
  My research spans storage systems, memory disaggregation, quantum computing readout,
  and applying neural networks to solve fundamental systems problems.`,
  bioExtended: `Previously, I worked as a Data Scientist at Astra Insurance and conducted
  research at the University of Chicago (OSDI '20), Boston University (EMNLP '21),
  CMU, Virginia Tech, and UW–Madison across topics ranging from ML for storage systems
  to NLP and quantum computing.`,
  researchInterests: [
    "Machine Learning for Systems",
    "Memory Disaggregation",
    "Quantum Computing",
    "Storage Systems",
    "NLP & Computer Vision",
  ],
};

export const publications = [
  {
    id: 1,
    title: "LinnOS: Predictability on Unpredictable Flash Storage with a Light Neural Network",
    authors: ["Mingzhe Hao", "Levent Toksoz", "Nanqinqin Li", "Edward Edberg Halim", "Henry Hoffmann", "Haryadi S. Gunawi"],
    venue: "14th USENIX Symposium on Operating Systems Design and Implementation",
    venueShort: "OSDI 2020",
    year: 2020,
    tags: ["Systems", "ML for Systems", "Storage"],
    highlight: "Reduced average I/O latencies by 9.6–79.6% with 87–97% inference accuracy and 4–6μs overhead. State-of-the-art method.",
    color: "cyan",
  },
  {
    id: 2,
    title: "Detecting Frames in News Headlines and Lead Images in U.S. Gun Violence Coverage",
    authors: ["Isidora Tourni", "Lei Guo", "Taufiq Daryanto", "Fabian Zhafransyah", "Edward Edberg Halim", "Mona Jalal", "Boqi Chen", "Sha Lai", "Hengchang Hu", "Margrit Betke", "Prakash Ishwar", "Derry Tanti Wijaya"],
    venue: "Conference on Empirical Methods in Natural Language Processing",
    venueShort: "EMNLP 2021",
    year: 2021,
    tags: ["NLP", "Computer Vision", "Multimodal"],
    highlight: "Achieved 87% accuracy on frame detection using lead images and world knowledge.",
    color: "purple",
  },
  {
    id: 3,
    title: "OpenFraming: Open-sourced Tool for Computational Framing Analysis of Multilingual Data",
    authors: ["Vibhu Bhatia", "Vidya Prasad Akavoor", "Sejin Paik", "Lei Guo", "Mona Jalal", "Alyssa Smith", "David Assefa Tofu", "Edward Edberg Halim", "Yimeng Sun", "Margrit Betke", "Prakash Ishwar", "Derry Tanti Wijaya"],
    venue: "Conference on Empirical Methods in Natural Language Processing",
    venueShort: "EMNLP 2021",
    year: 2021,
    tags: ["NLP", "Open Source", "Multilingual"],
    highlight: "Interactive web-based tool enabling researchers to perform computational framing analysis without writing code.",
    color: "green",
  },
];

export const projects = [
  {
    id: 1,
    title: "LinnOS — ML-Driven Flash Storage",
    description:
      "Applied light neural networks on Microsoft Azure traces to predict I/O latency on flash storage devices. Achieved 87–97% inference accuracy while reducing latencies by up to 79.6% with only 4–6μs overhead per I/O.",
    tags: ["C", "Python", "ML for Systems", "Neural Networks", "Storage"],
    status: "Published",
    statusColor: "green",
    venue: "OSDI 2020",
    icon: "⚡",
  },
  {
    id: 2,
    title: "Quantum Readout Optimization",
    description:
      "Pruned a baseline quantum computing readout model by 66× and developed a simulation framework that enhanced readout performance by 100× for neutral atom quantum computing platforms.",
    tags: ["Python", "Qiskit", "Quantum Computing", "Model Pruning"],
    status: "Research",
    statusColor: "cyan",
    venue: "UW–Madison",
    icon: "⚛️",
  },
  {
    id: 3,
    title: "OpenFraming — NLP Framing Tool",
    description:
      "Built an interactive web-based platform for computational framing analysis of multilingual data. Allows researchers to analyze news framing without writing code.",
    tags: ["Python", "NLP", "Web Dev", "React", "MongoDB"],
    status: "Published",
    statusColor: "green",
    venue: "EMNLP 2021",
    icon: "🧠",
  },
  {
    id: 4,
    title: "Memory Access Pattern Analysis",
    description:
      "Processed, clustered, and visualized memory access patterns from real workloads to explore the application of machine learning techniques in operating systems and memory management.",
    tags: ["Python", "Clustering", "Visualization", "ML for Systems"],
    status: "In Progress",
    statusColor: "purple",
    venue: "UW–Madison",
    icon: "🔬",
  },
  {
    id: 5,
    title: "Google Workload Trace Analysis",
    description:
      "Analyzed large-scale Google memory trace files to derive insights for optimizing disaggregated memory systems. Developed visualization pipelines to identify access pattern anomalies.",
    tags: ["C", "Python", "Bash", "Memory Systems"],
    status: "Research",
    statusColor: "cyan",
    venue: "CMU / Virginia Tech",
    icon: "📊",
  },
  {
    id: 6,
    title: "Hospital Fraud Detection",
    description:
      "Built statistical and ML-based models to detect fraudulent insurance claims from hospital data at Astra Insurance. Deployed in production to flag anomalous billing patterns.",
    tags: ["Python", "Scikit-learn", "Statistics", "Fraud Detection"],
    status: "Deployed",
    statusColor: "green",
    venue: "Astra Insurance",
    icon: "🔍",
  },
];

export const skills = {
  "Programming Languages": ["C/C++", "Python", "Bash"],
  "Quantum Computing": ["Qiskit", "Cirq", "Pennylane"],
  "Data Science & ML": ["PyTorch", "TensorFlow", "Scikit-Learn", "SQL", "Matplotlib"],
  "Robotics": ["ROS 2", "RaspberryPi"],
  "Web Development": ["HTML", "CSS", "Tailwind", "JavaScript", "Node", "Express", "MongoDB", "React"],
};

export const experience = [
  {
    role: "PhD Student",
    org: "University of Wisconsin–Madison",
    period: "Jan 2024 – Present",
    type: "education",
  },
  {
    role: "Teaching Assistant — CS 320 Data Science II",
    org: "University of Wisconsin–Madison",
    period: "Sept 2024 – Present",
    type: "teaching",
  },
  {
    role: "Research Assistant — Quantum Computing Readout",
    org: "UW–Madison (Advisor: Swamit Tannu)",
    period: "Jun 2024 – Jul 2025",
    type: "research",
  },
  {
    role: "Independent Study — ML for Systems",
    org: "UW–Madison (Advisor: Michael Swift)",
    period: "Sep 2025 – Dec 2025",
    type: "research",
  },
  {
    role: "Data Scientist",
    org: "Astra Insurance, Jakarta",
    period: "Nov 2019 – Aug 2021",
    type: "industry",
  },
];

import "server-only";
export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string[];
  tags: string[];
  type: string;
  visibility: "public" | "draft";
  icon: string;
  color: string;
  repository?: string;
  contribution?: string;
  problem?: string;
  solution?: string;
  results?: string;
  limitations?: string;
  image?: string;
  imageAlt?: string;
  evidence: string;
  metrics?: { label: string; value: number }[];
};
const projects: Project[] = [
  {
    slug: "eva",
    title: "EVA",
    subtitle: "Expert Virtual Auditor",
    description:
      "Making customer service dialogue reviews explainable, traceable and easier to challenge.",
    category: ["AI / ML", "Hackathons"],
    tags: ["Python", "FastAPI", "React", "PostgreSQL", "llama.cpp"],
    type: "Hackathon · Team project",
    visibility: "public",
    icon: "eye",
    color: "mint",
    repository: "https://github.com/ChachDev/EVA",
    contribution:
      "Team member. The public README confirms my participation; it does not assign me ownership of a specific module.",
    problem:
      "A single quality score does not explain what happened in a customer conversation.",
    solution:
      "The team built configurable checklists, criterion-level explanations linked to dialogue evidence, and appeals that preserve the original evaluation. The model runs locally through llama.cpp.",
    results:
      "A working team prototype for the Freedom Broker CQA Hackathon, covering dialogue import, checklist versions, review history and appeals.",
    limitations:
      "Prototype evaluation is preliminary; model latency and generalization depend on the deployment and dataset.",
    evidence: "Public repository README, inspected 3 December 2026.",
  },
  {
    slug: "clothes-store",
    title: "Clothes Store",
    subtitle: "Go backend & commerce APIs",
    description:
      "A university team application with authentication, product management and aggregated sales analytics.",
    category: ["Backend", "University"],
    tags: ["Go", "Gin", "MongoDB", "JWT", "REST"],
    type: "University · Team project",
    visibility: "public",
    icon: "pickaxe",
    color: "blue",
    repository: "https://github.com/Tedra-ez/AdvancedProgramming_Final",
    contribution:
      "Member of the university project team, named in the repository. Individual endpoint ownership has not been independently confirmed.",
    problem:
      "A store needs consistent product, account, order and administrative workflows.",
    solution:
      "Go and Gin APIs, MongoDB storage, JWT authentication, and an admin dashboard. MongoDB aggregation pipelines compute compact sales summaries.",
    results:
      "Repository includes customer and admin flows, API documentation and compound indexes for order queries.",
    evidence: "Public README and supplied CV.",
  },
  {
    slug: "household-classification",
    title: "Small objects. Real learning.",
    subtitle: "Household image classification",
    description:
      "420 original photographs. Three everyday categories. An experiment in generalizing to unseen objects.",
    category: ["AI / ML", "University"],
    tags: ["Python", "PyTorch", "ResNet18", "scikit-learn"],
    type: "Computer Vision · Academic experiment",
    visibility: "public",
    icon: "gem",
    color: "purple",
    contribution:
      "Collected and organized the original dataset and documented the comparison in my academic report.",
    problem:
      "Can transfer learning improve classification on physical objects absent from training?",
    solution:
      "Compare Logistic Regression and a frozen ResNet18 backbone with a trained classifier head. Split by object identity before augmentation: 300 training, 60 validation, 60 test images.",
    results:
      "ResNet18: 83.3% test accuracy and 0.826 macro F1. Logistic Regression: 48.3% accuracy and 0.458 macro F1 on the same held-out split.",
    limitations:
      "One small dataset from one camera. Nine of the ten ResNet18 errors are photos of the same unseen bottle; these results are not production accuracy.",
    image: "/images/projects/classification.webp",
    imageAlt:
      "Held-out test confusion matrices for Logistic Regression and ResNet18",
    evidence: "Final_Report_Nauanov_Alikhan.docx, supplied local coursework.",
    metrics: [
      { label: "Logistic Regression", value: 48.3 },
      { label: "ResNet18 transfer", value: 83.3 },
    ],
  },
  {
    slug: "tysu",
    title: "TYSU",
    subtitle: "A clearer path to university",
    description:
      "An EdTech initiative exploring digital guidance for the university admission journey in Kazakhstan.",
    category: ["Product"],
    tags: ["EdTech", "Product discovery", "Prototyping"],
    type: "EdTech · Team initiative",
    visibility: "public",
    icon: "book",
    color: "gold",
    contribution:
      "Worked on the initiative with the team. Specific responsibilities remain to be documented.",
    problem:
      "University admission information can be fragmented and difficult for applicants to navigate.",
    solution:
      "Explore organized information and digital educational guidance around applicant needs.",
    limitations:
      "Presented as an initiative, without claims of adoption, revenue or a founder title.",
    evidence:
      "Owner-supplied project brief and TUSU AI presentation materials.",
  },
  {
    slug: "fashion-mnist",
    title: "FashionMNIST lab",
    subtitle: "Seven experiments, one question",
    description:
      "Comparing architectures, optimizers, learning rates and batch sizes in a neural network study.",
    category: ["AI / ML", "University"],
    tags: ["Python", "CNN", "MLP", "Adam", "SGD"],
    type: "Machine Learning · Academic experiment",
    visibility: "public",
    icon: "code",
    color: "pink",
    results:
      "89.55% was the highest recorded accuracy across seven experiments. The original evaluation split is not confirmed.",
    limitations:
      "These are recorded coursework results supplied by the owner, not a production benchmark or independently reproduced evaluation.",
    evidence:
      "Owner-supplied experiment records; original executed notebook still needed.",
    metrics: [
      { label: "CNN · Adam · 0.001 · batch 64", value: 89.55 },
      { label: "CNN · SGD · 0.01 · batch 16", value: 88.9 },
      { label: "CNN · SGD · 0.01 · batch 64", value: 87.53 },
      { label: "CNN · SGD · 0.1", value: 86.66 },
      { label: "MLP comparison", value: 85.48 },
      { label: "CNN · SGD · 0.01 · batch 256", value: 83.08 },
      { label: "CNN · SGD · 0.001", value: 79.4 },
    ],
  },
  {
    slug: "aws-labs",
    title: "Cloud building blocks",
    subtitle: "AWS engineering laboratories",
    description:
      "Practical coursework in infrastructure, access management, storage, databases and scaling.",
    category: ["University", "Backend"],
    tags: ["AWS", "EC2", "S3", "IAM", "RDS", "Auto Scaling"],
    type: "Cloud Computing · Coursework",
    visibility: "public",
    icon: "cloud",
    color: "blue",
    contribution:
      "Completed practical academic assignments documented in local coursework reports.",
    solution:
      "Explore instance deployment, permissions, storage, databases, Auto Scaling and Application Load Balancing.",
    limitations:
      "Educational laboratory experience; no claim of operating commercial production infrastructure.",
    evidence: "AWS lab reports in supplied Cloud Computing coursework.",
  },
  {
    slug: "uniride",
    title: "UniRide",
    subtitle: "Planning a university carpool",
    description:
      "A scoped project management plan for a shared-ride coordination MVP at AITU.",
    category: ["Product", "University"],
    tags: ["Requirements", "WBS", "Risk management", "Planning"],
    type: "Project Management · Planning exercise",
    visibility: "public",
    icon: "compass",
    color: "mint",
    contribution:
      "Co-authored the team planning report. Named as proposed Project Manager; the report says final role assignments remain to be confirmed.",
    problem:
      "Informal chat messages can make student rides difficult to find and compare. Local demand remains an untested hypothesis.",
    solution:
      "A nine-week proposed implementation plan with scope, requirements, milestones, work packages, risk controls and acceptance criteria.",
    results: "Completed planning package dated 9 October 2026.",
    limitations:
      "Research, implementation and user testing remain future work. This is not a deployed ride service.",
    evidence: "UniRide Team Project 1 Final Report, local coursework.",
  },
  {
    slug: "twinturbo",
    title: "TwinTurbo.ai",
    subtitle: "",
    description: "Details awaiting verification.",
    category: [],
    tags: [],
    type: "Draft",
    visibility: "draft",
    icon: "code",
    color: "blue",
    evidence: "Unverified candidate",
  },
];
export function getProjects() {
  return projects.filter((p) => p.visibility === "public");
}
export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}

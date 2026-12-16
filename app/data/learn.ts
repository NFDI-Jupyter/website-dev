import type { IconType } from "react-icons";
import {
  LuBadgeCheck,
  LuCode,
  LuDatabase,
  LuGitBranch,
  LuZap,
  LuBookOpen,
} from "react-icons/lu";

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  moduleHref: string;
  repositoryHref?: string;
  icon: IconType;
  accent: string;
}

export interface LearningPathStep {
  module: LearningModule;
  description: string;
}

export interface LearningPath {
  title: string;
  steps: LearningPathStep[];
}

export interface LearnData {
  modules: LearningModule[];
  paths: LearningPath[];
  trainerSection: {
    intro: string;
    usageHeading: string;
    guidance: { title: string; description: string }[];
    workshopHeading: string;
    agenda: { part: string; activity: string }[];
  };
}

const modules = {
  gettingStarted: {
    id: "getting-started",
    title: "Getting started",
    description: "Sign in, launch an environment, and explore JupyterLab.",
    moduleHref: "https://nfdi-jupyter.github.io/training/getting-started",
    icon: LuBookOpen,
    accent: "bg-[#e2f2f6] text-[#087997]",
  },
  languagesAndKernels: {
    id: "languages-kernels",
    title: "Working with different programming languages and kernels",
    description: "Use different languages and manage kernels in Jupyter4NFDI.",
    moduleHref:
      "https://nfdi-jupyter.github.io/learn-jupyter4nfdi-languages-kernels/",
    repositoryHref:
      "https://github.com/NFDI-Jupyter/learn-jupyter4nfdi-languages-kernels",
    icon: LuCode,
    accent: "bg-[#e2f2f6] text-[#087997]",
  },
  projectReady: {
    id: "project-ready",
    title: "Prepare your project to be Jupyter4NFDI-ready",
    description:
      "Configure a repository for reproducible launches with repo2docker.",
    moduleHref: "https://nfdi-jupyter.github.io/learn-jupyter4nfdi-ready/",
    repositoryHref: "https://github.com/NFDI-Jupyter/learn-jupyter4nfdi-ready",
    icon: LuGitBranch,
    accent: "bg-[#f3eafb] text-[#7542a5]",
  },
  notebookValidation: {
    id: "notebook-validation",
    title: "Automated Notebook Validation",
    description:
      "Run and validate notebooks automatically using GitHub Actions.",
    moduleHref:
      "https://nfdi-jupyter.github.io/learn-jupyter4nfdi-automated-validation/",
    repositoryHref:
      "https://github.com/NFDI-Jupyter/learn-jupyter4nfdi-automated-validation",
    icon: LuBadgeCheck,
    accent: "bg-[#eaf4e9] text-[#477842]",
  },
  externalStorage: {
    id: "external-storage",
    title: "Working with external data storage",
    description:
      "Mount external storage and access datasets from an environment.",
    moduleHref:
      "https://nfdi-jupyter.github.io/learn-jupyter4nfdi-mouting-data/",
    repositoryHref:
      "https://github.com/NFDI-Jupyter/learn-jupyter4nfdi-mouting-data",
    icon: LuDatabase,
    accent: "bg-[#fff0df] text-[#a75a13]",
  },
  gpuAccess: {
    id: "gpu-access",
    title: "Getting access to GPUs on Jupyter4NFDI",
    description:
      "Request GPU access and learn when GPU acceleration is useful.",
    moduleHref: "https://nfdi-jupyter.github.io/learn-jupyter4nfdi-gpu/",
    repositoryHref: "https://github.com/NFDI-Jupyter/learn-jupyter4nfdi-gpu",
    icon: LuZap,
    accent: "bg-[#fbe8e8] text-[#a94343]",
  },
} satisfies Record<string, LearningModule>;

export const data = {
  modules: Object.values(modules),
  paths: [
    {
      title: "I am new to Jupyter4NFDI",
      steps: [
        {
          module: modules.gettingStarted,
          description:
            "Sign in, launch an environment, and explore JupyterLab.",
        },
        {
          module: modules.languagesAndKernels,
          description: "Understand how notebooks execute code.",
        },
        {
          module: modules.externalStorage,
          description: "Connect the data you need.",
        },
      ],
    },
    {
      title: "I want to bring my research project to Jupyter4NFDI",
      steps: [
        {
          module: modules.projectReady,
          description: "Define dependencies and a reproducible environment.",
        },
        {
          module: modules.languagesAndKernels,
          description: "Configure the kernels your work needs.",
        },
        {
          module: modules.notebookValidation,
          description: "Check that notebooks continue to run.",
        },
      ],
    },
    {
      title: "I need additional computing or data resources",
      steps: [
        {
          module: modules.externalStorage,
          description: "Connect data to your work.",
        },
        {
          module: modules.gpuAccess,
          description: "Explore GPU computing and learn how to request access.",
        },
      ],
    },
  ],
  trainerSection: {
    intro:
      "The training modules are designed for self-study, but they can also support instructor-led workshops, demonstrations, and training events.",
    usageHeading: "Using the modules in a workshop",
    guidance: [
      {
        title: "Select a learning outcome.",
        description:
          "Choose one or two modules relevant to your audience rather than attempting to cover everything.",
      },
      {
        title: "Check access in advance.",
        description:
          "Make sure participants can log in and launch an environment before the hands-on exercises.",
      },
      {
        title: "Build in time for practice.",
        description:
          "Allow participants to use their own code or datasets when practical.",
      },
      {
        title: "Point to the original materials.",
        description:
          "The linked Jupyter Books can serve as references after the workshop.",
      },
      {
        title: "Check the licence.",
        description:
          "The modules are published in separate repositories and their licensing terms may differ. Consult each repository before adapting or redistributing content.",
      },
    ],
    workshopHeading: "A possible workshop structure",
    agenda: [
      {
        part: "Welcome and setup",
        activity: "Sign in, launch an environment, introduce JupyterLab",
      },
      {
        part: "Guided demonstration",
        activity: "Work through the key concepts in a selected module",
      },
      {
        part: "Hands-on practice",
        activity: "Participants work through the exercises",
      },
      {
        part: "Apply and discuss",
        activity: "Try the workflow with participants’ own projects",
      },
      {
        part: "Wrap-up",
        activity: "Share next steps and links to self-study resources",
      },
    ],
  },
} satisfies LearnData;

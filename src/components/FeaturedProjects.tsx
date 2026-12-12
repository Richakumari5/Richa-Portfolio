import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Brain,
  Car,
  Dna,
  GraduationCap,
  Shield,
  ShoppingCart,
  Zap,
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

const projects = [
  {
    title: "Skolasti",
    tech: ["React", "Tamagui", "Redux", "REST APIs", "Jest", "Azure Blob"],
    highlights: [
      "Online course platform for coaches and educators to build, sell, and manage courses.",
      "Implementing HOC-based feature flags to control features per subscription plan.",
      "Developing cross-platform UI components within a shared Tamagui design system.",
      "Implementing media and file upload/retrieval with Azure Blob Storage.",
    ],
    icon: <GraduationCap className="text-indigo-600" size={24} />,
  },
  {
    title: "Blackdart",
    tech: ["React", "TypeScript", "Tailwind", "Redux", "GraphQL", "Vite", "AI"],
    highlights: [
      "Contributed to an AI-powered enterprise dashboard for automated data monitoring and management.",
      "Built Admin and Customer dashboards with real-time updates using Pusher JS.",
      "Developed intelligent UI workflows for data refresh, status tracking, and analytics visualization.",
      "Optimized large datasets using memoization, lazy loading, and efficient state management.",
      "Validated AI-generated code and contributed to prompt engineering.",
    ],
    icon: <Brain className="text-indigo-600" size={24} />,
  },
  {
    title: "GeneAura",
    tech: ["React", "TypeScript", "Tailwind", "Redux", "GraphQL", "Framer Motion"],
    highlights: [
      "Developed Admin, Customer, and Partner dashboards with role-specific interfaces.",
      "Implemented a robust RBAC system for secure, granular access control.",
      "Integrated GraphQL with backend-driven sorting and pagination.",
      "Delivered fully mobile-responsive Customer and Partner views.",
      "Built a unified mobile-web integrated UI layer.",
    ],
    icon: <Dna className="text-indigo-600" size={24} />,
  },
  {
    title: "NTL Management Suite",
    tech: ["React", "React Native", "TypeScript", "Redux", "Bootstrap", "MUI", "Ant Design"],
    highlights: [
      "Designed responsive web interfaces using React, Redux, and modern UI libraries.",
      "Implemented Google Maps integration for location selection.",
      "Contributed to Android and iOS mobile apps using React Native.",
      "Integrated REST and GraphQL APIs.",
    ],
    icon: <Car className="text-indigo-600" size={24} />,
  },
  {
    title: "Splendid",
    tech: ["React", "TypeScript", "Redux", "Bootstrap", "OAuth"],
    highlights: [
      "Built the complete admin dashboard independently.",
      "Contributed to the brand dashboard and optimized API integrations.",
      "Implemented OAuth for Instagram, Facebook, and YouTube.",
    ],
    icon: <ShoppingCart className="text-indigo-600" size={24} />,
  },
  {
    title: "SafeCommute",
    tech: ["React", "TypeScript", "Redux", "Bootstrap", "GraphQL"],
    highlights: [
      "Built scalable frontend modules.",
      "Integrated GraphQL and REST APIs.",
      "Developed reusable components that improved development speed by 30%.",
    ],
    icon: <Shield className="text-indigo-600" size={24} />,
  },
  {
    title: "Witmer",
    tech: ["React", "TypeScript", "WebSockets", "Playwright", "Selenium", "AI"],
    highlights: [
      "Built dynamic UI and real-time features using WebSockets.",
      "Integrated AI services for intelligent, context-aware functionality.",
      "Automated testing using Playwright and Selenium.",
      "Integrated GraphQL and REST APIs.",
    ],
    icon: <Zap className="text-indigo-600" size={24} />,
  },
];

export default function FeaturedProjects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-gray-800 mb-16"
        >
          Featured Projects
        </motion.h2>
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{
                y: -10,
                transition: { type: "spring", stiffness: 300 },
              }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-3 flex items-center">
                  {project.icon}
                  <span className="ml-2">{project.title}</span>
                </h3>
                {/* <p className="text-gray-600 mb-4">{project.description}</p> */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <ul className="space-y-2 mb-4">
                  {project.highlights.map((highlight, i) => (
                    <motion.li
                      key={i}
                      className="text-gray-600 text-sm flex items-start"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <span className="mr-2 text-blue-500">•</span>
                      {highlight}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import {
  ExternalLink,
  Github,
  BarChart3,
  Database,
  Code2,
  Lock,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

interface ProjectItem {
  title: string;
  year: string;
  description: string;
  image: string;
  tags: string[];
  category: "Power BI" | "Data Science" | "Web & Analytics";
  githubUrl?: string;
  isPrivate?: boolean;
}

const projects: ProjectItem[] = [
  {
    title: "Aarong Retail Visitor-wise Sales Analysis",
    year: "2025",
    description:
      "Designed a retail analytics dashboard examining visitor-wise sales trends, store-level performance, and customer conversion patterns to support merchandising and operational decisions.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    tags: ["Power BI", "Power Query", "DAX", "Retail Analytics"],
    category: "Power BI",
    githubUrl: "https://github.com/mhnayeem001",
  },
  {
    title: "Sales Performance Dashboard — AdventureWorksDW2022",
    year: "2025",
    description:
      "Built an interactive sales performance dashboard on the AdventureWorks data warehouse to evaluate revenue KPIs, product-category performance, and regional comparisons.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["Power BI", "Star Schema", "DAX", "KPI Tracking"],
    category: "Power BI",
    githubUrl:
      "https://github.com/mhnayeem001/Power-BI-Sales-Dashboard-Project",
  },
  {
    title: "Crime Data Analysis of Bangladesh (2009–2025)",
    year: "2025",
    description:
      "Analyzed multi-year national crime datasets spanning 2009–2025, visualizing regional distributions, historical trends, and category patterns for evidence-based insight.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tags: ["Power BI", "Trend Analysis", "Regional Visualization"],
    category: "Power BI",
    githubUrl: "https://github.com/mhnayeem001",
  },
  {
    title: "Global Development Indicators — World Bank Data",
    year: "2025",
    description:
      "Evaluated World Bank macroeconomic indicators including GDP, population, and income levels to build global trend dashboards supporting policy and market research.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    tags: ["Power BI", "Macroeconomic Analytics", "DAX"],
    category: "Power BI",
    githubUrl:
      "https://github.com/mhnayeem001/Power-BI-World-Bank-Data-Analysis",
  },
  {
    title: "Stroke Prediction & Correlation Analysis Using R",
    year: "2024",
    description:
      "Conducted statistical modeling, correlation analysis, and hypothesis testing in R to assess stroke risk factors and communicate clinical relationships visually.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    tags: ["R", "ggplot2", "ggcorrplot", "Hypothesis Testing"],
    category: "Data Science",
    githubUrl: "https://github.com/mhnayeem001/Data-Science",
  },
  {
    title: "BloodBridge-BD — 64-District Donor & Analytics Platform",
    year: "2026",
    description:
      "Engineered a voluntary blood donation and discovery web platform covering all 64 districts of Bangladesh, complete with multi-criteria donor search, verification workflows, and an interactive admin analytics dashboard.",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "TypeScript", "Recharts", "Firebase"],
    category: "Web & Analytics",
    isPrivate: true,
  },
  {
    title: "Human Atlas (Bangla Edition) — 3D Interactive Explorer",
    year: "2026",
    description:
      "Built an interactive 3D human anatomy explorer featuring 2,234 individually selectable meshes across 15 anatomical systems with Bengali descriptions and smooth web controls.",
    image:
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "TypeScript", "Three.js", "Python"],
    category: "Web & Analytics",
    isPrivate: true,
  },
];

const categories = ["All", "Power BI", "Data Science", "Web & Analytics"] as const;

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const getCategoryIcon = (category: ProjectItem["category"]) => {
    switch (category) {
      case "Power BI":
        return <BarChart3 className="h-4 w-4" />;
      case "Data Science":
        return <Database className="h-4 w-4" />;
      case "Web & Analytics":
        return <Code2 className="h-4 w-4" />;
    }
  };

  return (
    <section id="projects" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Enterprise BI dashboards, statistical research studies, and custom full-stack analytics platforms.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeFilter === category
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-300 overflow-hidden flex flex-col transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-sm text-white text-xs font-semibold">
                  {project.year}
                </div>
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-slate-800 text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                  {getCategoryIcon(project.category)}
                  <span>{project.category}</span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug mb-2.5 group-hover:text-blue-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    {project.isPrivate ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg">
                        <Lock className="h-3.5 w-3.5" />
                        Private Repository
                      </span>
                    ) : (
                      <>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          GitHub Repository
                          <ExternalLink className="h-4 w-4" />
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                          aria-label={`GitHub repo for ${project.title}`}
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href="https://github.com/mhnayeem001?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-blue-700 text-white px-7 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all font-semibold text-sm"
          >
            <Github className="h-4 w-4" />
            Explore All Repositories on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

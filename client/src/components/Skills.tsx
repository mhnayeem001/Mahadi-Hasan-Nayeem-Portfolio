import { motion } from "framer-motion";
import {
  BarChart3,
  Database,
  BrainCircuit,
  Code2,
} from "lucide-react";

const skillCategories = [
  {
    title: "BI & Visualization",
    subtitle: "Executive intelligence, KPI architecture & geospatial reporting",
    icon: BarChart3,
    accent: "from-blue-600 to-indigo-600",
    pillStyle: "bg-blue-50 text-blue-800 border-blue-100",
    skills: [
      "Power BI (DAX, Power Query, Data Modeling)",
      "Microsoft Excel (Advanced)",
      "Google Sheets",
      "Executive Dashboards",
      "KPI Design",
      "Geospatial / Map-Based Analytics",
      "Stakeholder Management",
    ],
  },
  {
    title: "Data, Databases & ETL",
    subtitle: "Automated pipelines, relational databases & statistical programming",
    icon: Database,
    accent: "from-emerald-600 to-teal-600",
    pillStyle: "bg-emerald-50 text-emerald-800 border-emerald-100",
    skills: [
      "SQL",
      "PostgreSQL",
      "MySQL",
      "ETL Pipelines",
      "Data Cleaning",
      "Python (Pandas, NumPy, Automation)",
      "R (Statistical Analysis, ggplot2)",
    ],
  },
  {
    title: "Analytics & Modeling",
    subtitle: "Predictive modeling, commercial forecasting & applied statistics",
    icon: BrainCircuit,
    accent: "from-purple-600 to-indigo-600",
    pillStyle: "bg-purple-50 text-purple-800 border-purple-100",
    skills: [
      "Sales & Target Forecasting",
      "Regression Analysis",
      "Cohort Analysis",
      "Churn Modeling",
      "Applied Statistics",
      "Machine Learning (Scikit-learn)",
    ],
  },
  {
    title: "Web Dashboards & Tools",
    subtitle: "Custom interactive web analytics & modern engineering workflow",
    icon: Code2,
    accent: "from-slate-700 to-slate-900",
    pillStyle: "bg-slate-100 text-slate-800 border-slate-200",
    skills: [
      "HTML & CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Git / GitHub",
      "Jupyter Notebook",
      "VS Code",
      "Supabase",
      "Firebase",
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 bg-slate-50 border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100/70 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            Core Competencies
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Technical Skills
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A full-stack analytics toolkit spanning enterprise BI, automated ETL pipelines, statistical modeling, and custom web dashboards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-br ${category.accent} text-white shadow-sm shrink-0`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {category.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border ${category.pillStyle}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

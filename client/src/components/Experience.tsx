import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Executive, Analytics & Insights",
    company: "Sokrio Technologies Ltd.",
    logo: "/logos/sokrio.jpeg",
    period: "Nov 2025 – Present",
    location: "Dhaka, Bangladesh",
    badge: "Current Role",
    stack: ["Power BI", "SQL", "Python", "Excel", "Google Sheets", "React", "Next.js", "Geospatial Analytics"],
    highlights: [
      "Built and maintained 50+ automated live dashboards serving 53+ enterprise clients, selecting the right stack—Power BI, SQL, Excel, Google Sheets, Python, or custom web dashboards (HTML, JavaScript, React, Next.js)—based on client needs.",
      "Analyzed nationwide retail-chain datasets spanning 1.8M+ outlets and 500M+ records to uncover territory gaps, regional distribution coverage, and growth opportunities across Bangladesh using map-based geospatial analytics.",
      "Automated recurring ETL, data cleaning, and reporting pipelines, compressing multi-day and repetitive 20-minute manual client tasks down to minutes while improving data reliability.",
      "Delivered sales and target forecasting, regression analyses, and cohort studies to support executive intelligence and data-driven commercial planning.",
      "Led end-to-end stakeholder management directly with leading FMCG and industrial enterprises, translating business requirements into actionable insights and strategic reviews.",
      "Conducted cross-industry data analysis and contributed to thought leadership by translating market trends, retailer behavior, and churn patterns into executive insights.",
    ],
  },
  {
    role: "Data Analyst Intern",
    company: "Techmak Technology",
    logo: "/logos/techmak.jpeg",
    period: "Jun 2025 – Oct 2025",
    location: "Dhaka, Bangladesh",
    badge: "Internship",
    stack: ["Power BI", "Excel", "Python", "R", "Financial KPIs"],
    highlights: [
      "Developed 5 interactive dashboards monitoring departmental budgets, organizational expenditures, and financial KPIs for leadership review sessions.",
      "Analyzed spending patterns and cost variances using Power BI, Excel, Python, and R to support expense tracking and budget planning.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100/70 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            Career History
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Work Experience
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Delivering enterprise business intelligence, ETL automation, and strategic analytics across FMCG, retail, and technology sectors.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all overflow-hidden"
            >
              <div className="p-6 sm:p-8">
                {/* Header Row with Company Logo */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl bg-white border border-slate-200 p-2 flex items-center justify-center shrink-0 shadow-sm">
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1">
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                          {exp.role}
                        </h3>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            exp.badge === "Current Role"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-slate-100 text-slate-700 border border-slate-200"
                          }`}
                        >
                          {exp.badge}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-base font-semibold text-blue-700">
                        <Briefcase className="h-4 w-4" />
                        <span>{exp.company}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-sm text-slate-500">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 bg-slate-100 px-3 py-1 rounded-lg">
                      <Calendar className="h-4 w-4 text-blue-600" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-slate-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="mt-6 space-y-3">
                  {exp.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-slate-600 leading-relaxed text-sm sm:text-base"
                    >
                      <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack Tags */}
                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

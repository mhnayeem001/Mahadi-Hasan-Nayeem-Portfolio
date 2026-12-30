import {
  TrendingUp,
  Database,
  BarChart3,
  Award,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
  const highlights = [
    "Automated live BI & custom web dashboards for 53+ enterprise clients",
    "Bangladesh map-based geospatial analytics across 1.8M+ retail outlets",
    "End-to-end ETL automation, forecasting, regression & cohort modeling",
    "M.Sc. in Applied Statistics & Data Science at Jahangirnagar University",
  ];

  const stats = [
    {
      value: "50+",
      label: "Live Dashboards",
      icon: <BarChart3 className="h-5 w-5" />,
      color: "bg-blue-600 text-white",
    },
    {
      value: "53+",
      label: "Enterprise Clients",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "bg-indigo-600 text-white",
    },
    {
      value: "500M+",
      label: "Records Analyzed",
      icon: <Database className="h-5 w-5" />,
      color: "bg-teal-600 text-white",
    },
    {
      value: "3.78",
      label: "B.Sc. CGPA (AIUB)",
      icon: <Award className="h-5 w-5" />,
      color: "bg-slate-800 text-white",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Bridging Statistical Rigor &amp; Executive Intelligence
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Analytics &amp; Insights Executive turning nationwide datasets into clear,
            measurable commercial decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Portrait Image Card (2nd image) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-blue-600/20 via-indigo-500/20 to-cyan-400/20 blur-xl" />
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white p-2 shadow-xl">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100">
                  <img
                    src="/images/profile-about.jpeg"
                    alt="Md. Mahadi Hasan Nayeem at 24th Convocation Ceremony"
                    className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5 text-white">
                    <p className="text-sm font-semibold">Md. Mahadi Hasan Nayeem</p>
                    <p className="text-xs text-slate-200">
                      B.Sc. in CSE (AIUB) • M.Sc. Candidate (Jahangirnagar University)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Professional Summary & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="p-7 rounded-2xl border border-slate-200 bg-slate-50/60 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Professional Summary
              </h3>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
                I am an <span className="font-semibold text-slate-900">Analytics &amp; Insights Executive</span>{" "}
                with over one year of full-time experience building automated live dashboards,
                Bangladesh map-based geospatial analyses, advanced data analysis, and executive
                intelligence solutions for enterprise clients.
              </p>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
                Currently pursuing an <span className="font-semibold text-blue-700">M.Sc. in Applied Statistics and Data Science</span>{" "}
                at Jahangirnagar University, I combine statistical thinking with modern BI and
                custom web analytics tools to translate complex operational data into clear,
                data-driven business strategies.
              </p>

              <ul className="space-y-2.5">
                {highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all"
                >
                  <div className={`w-9 h-9 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-slate-500 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

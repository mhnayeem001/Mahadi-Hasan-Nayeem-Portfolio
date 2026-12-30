import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { motion } from "framer-motion";

const educationList = [
  {
    degree: "Master of Science (M.Sc.) in Applied Statistics and Data Science",
    institution: "Jahangirnagar University",
    logo: "/logos/ju.png",
    period: "Apr 2026 – Present",
    location: "Savar, Dhaka",
    badge: "In Progress",
    detail:
      "Focusing on applied statistical modeling, advanced data science methodologies, and quantitative research.",
  },
  {
    degree: "Bachelor of Science (B.Sc.) in Computer Science and Engineering",
    institution: "American International University-Bangladesh (AIUB)",
    logo: "/logos/aiub.png",
    period: "2022 – 2025",
    location: "Dhaka, Bangladesh",
    badge: "CGPA: 3.78 / 4.00",
    detail:
      "Graduated with distinction and awarded the Dean's List Honor Award in both 2023 and 2024.",
  },
  {
    degree: "Higher Secondary Certificate (HSC) — Science",
    institution: "MEH Arif College",
    logo: "/logos/arif-college.png",
    period: "Higher Secondary",
    location: "Konabari, Gazipur",
    badge: "Science Group",
    detail:
      "Completed higher secondary education with a strong foundation in mathematics, physics, and analytical sciences.",
  },
  {
    degree: "Secondary School Certificate (SSC) — Science",
    institution: "Dhaka Engineering University School",
    logo: "/logos/deus.png",
    period: "Secondary",
    location: "Gazipur, Bangladesh",
    badge: "Science Group",
    detail:
      "Completed secondary schooling with focus on science and quantitative subjects.",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-3">
            Academic Background
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Education
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Combining Computer Science engineering fundamentals with advanced Applied Statistics &amp; Data Science.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationList.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group bg-slate-50/70 hover:bg-white rounded-2xl border border-slate-200 hover:border-blue-300 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl bg-white border border-slate-200 p-2 flex items-center justify-center shrink-0 shadow-sm">
                    <img
                      src={edu.logo}
                      alt={`${edu.institution} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold mb-2 ${
                        edu.badge.includes("CGPA")
                          ? "bg-amber-50 text-amber-800 border border-amber-200"
                          : edu.badge === "In Progress"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-blue-50 text-blue-700 border border-blue-100"
                      }`}
                    >
                      {edu.badge.includes("CGPA") && <Award className="h-3 w-3" />}
                      {edu.badge}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                      {edu.degree}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm font-semibold text-blue-700 mb-3">
                  <GraduationCap className="h-4 w-4 shrink-0" />
                  <span>{edu.institution}</span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {edu.detail}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-blue-600" />
                  {edu.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {edu.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

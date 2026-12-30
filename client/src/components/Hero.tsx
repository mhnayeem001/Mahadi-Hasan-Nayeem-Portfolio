import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Download,
  BarChart3,
  Building2,
  MapPin,
  Database,
  Linkedin,
  Github,
  Mail,
} from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const stats = [
    {
      icon: <BarChart3 className="h-5 w-5" />,
      value: "50+",
      label: "Automated Live Dashboards",
    },
    {
      icon: <Building2 className="h-5 w-5" />,
      value: "53+",
      label: "Enterprise Clients Served",
    },
    {
      icon: <Database className="h-5 w-5" />,
      value: "1.8M+",
      label: "Outlets & 500M+ Records",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-blue-50/40 pt-24 pb-20"
    >
      {/* Subtle architectural background pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-96 w-[44rem] rounded-full bg-gradient-to-r from-blue-200/40 via-indigo-200/40 to-cyan-200/40 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Profile Image (1st image) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto mb-7 w-40 h-40 sm:w-44 sm:h-44"
        >
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 opacity-80 blur-sm" />
          <div className="relative w-full h-full rounded-full p-1 bg-white shadow-xl">
            <img
              src="/images/profile-hero.jpeg"
              alt="Md. Mahadi Hasan Nayeem"
              className="w-full h-full rounded-full object-cover object-top"
            />
          </div>
          <div
            title="Executive, Analytics & Insights"
            className="absolute bottom-1 right-1 bg-white p-2 rounded-full shadow-lg border border-slate-100"
          >
            <BarChart3 className="h-5 w-5 text-blue-600" />
          </div>
        </motion.div>

        {/* Current Role Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-800 text-xs sm:text-sm font-medium mb-6"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Executive, Analytics &amp; Insights at Sokrio Technologies Ltd.
        </motion.div>

        {/* Name & Title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-4"
        >
          Md. Mahadi Hasan{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600">
            Nayeem
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl font-medium text-slate-700 mb-5"
        >
          Data Analyst &nbsp;•&nbsp; Business Intelligence &nbsp;•&nbsp; Geospatial &amp; Executive Analytics
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="max-w-3xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed mb-8"
        >
          Building automated live dashboards, Bangladesh map-based geospatial analyses,
          and executive intelligence solutions for enterprise clients—combining statistical
          rigor with Power BI, SQL, Python, and modern web analytics.
        </motion.p>

        {/* Location & Quick Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600 mb-10"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-blue-600" />
            Kuril, Dhaka, Bangladesh
          </span>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <a
            href="mailto:mhnayem01@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-blue-700 transition-colors"
          >
            <Mail className="h-4 w-4 text-blue-600" />
            mhnayem01@gmail.com
          </a>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <a
            href="https://www.linkedin.com/in/mahadihasannayeem/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-blue-700 transition-colors"
          >
            <Linkedin className="h-4 w-4 text-blue-600" />
            LinkedIn
          </a>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <a
            href="https://github.com/mhnayeem001"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-blue-700 transition-colors"
          >
            <Github className="h-4 w-4 text-slate-800" />
            GitHub
          </a>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.35 }}
          className="flex flex-col sm:flex-row justify-center gap-4 mb-14"
        >
          <Button
            onClick={() => scrollToSection("contact")}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 h-12 text-base font-semibold shadow-lg shadow-blue-600/20 hover:shadow-xl transition-all rounded-xl"
          >
            Let&apos;s Collaborate <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <a
            href="/Mahadi-Hasan-Nayeem-CV.pdf"
            download="Mahadi_Hasan_Nayeem_CV.pdf"
          >
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-2 border-slate-300 hover:border-blue-600 bg-white text-slate-800 hover:text-blue-700 px-8 h-12 text-base font-semibold shadow-sm hover:shadow-md transition-all rounded-xl gap-2"
            >
              <Download className="h-4 w-4" />
              Download Updated CV
            </Button>
          </a>
        </motion.div>

        {/* Key Impact Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-sm border border-slate-200/80 hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-center sm:justify-start gap-4">
                <div className="p-3 bg-blue-50 rounded-xl text-blue-600 border border-blue-100">
                  {stat.icon}
                </div>
                <div className="text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-500">
                    {stat.label}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

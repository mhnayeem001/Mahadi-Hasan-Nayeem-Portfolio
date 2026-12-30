import { useState } from "react";
import {
  BookOpen,
  Award,
  BadgeCheck,
  ExternalLink,
  Trophy,
  Camera,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const publications = [
  {
    title:
      "Sustaining Intelligent Societies Through Renewable Energy Sources for AI Development",
    type: "Book Chapter — First Author (2027)",
    venue: "IGI Global Scientific Publishing, pp. 67–108",
    authors: "M. H. Nayeem, M. S. Kabir, S. M. Rohan, A. Imtiaz",
  },
  {
    title: "Streamlining Dhaka's Daily Journey: The E-Ticketing Revolution",
    type: "Journal Article — 3rd Author (2024)",
    venue: "Journal of Reproducible Research, Vol. 2, Issue 2 • Cited by 1",
    authors: "Co-authored research publication",
  },
];

const certifications = [
  {
    title: "Exercising Leadership: Foundational Principles",
    issuer: "HarvardX (edX)",
    date: "Feb 2026",
    credentialId: "1af1f43019b3454581d76163cc796284",
    url: "https://courses.edx.org/certificates/1af1f43019b3454581d76163cc796284",
  },
  {
    title: "Analyzing and Visualizing Data with Power BI",
    issuer: "DavidsonX (edX)",
    date: "Jun 2025",
    credentialId: "24781793b41e47789ba2ffeabedd07c9",
    url: "https://courses.edx.org/certificates/24781793b41e47789ba2ffeabedd07c9",
  },
  {
    title: "Data Analytics Basics for Everyone",
    issuer: "edX Verified",
    date: "May 2025",
    credentialId: "a49c4830ab9545ea8721455829b5e9a1",
    url: "https://courses.edx.org/certificates/a49c4830ab9545ea8721455829b5e9a1",
  },
];

const honors = [
  {
    title: "Bangladesh Innovation Awards (BIIN) — Champion",
    organization: "Sokrio DMS • Sokrio Technologies Ltd.",
    year: "2025",
    description:
      "Part of the Sokrio Technologies team recognized as Champion in Business Solution (Sokrio DMS) by the Bangladesh ICT & Innovation Network (BIIN).",
    logo: "/logos/sokrio.jpeg",
  },
  {
    title: "Dean's List Honor Award",
    organization: "American International University-Bangladesh (AIUB)",
    year: "2023, 2024",
    description:
      "Recognized for sustained academic excellence in B.Sc. Computer Science & Engineering with a CGPA of 3.78 / 4.00.",
    logo: "/logos/aiub.png",
  },
  {
    title: "GYA Youth Leadership Award",
    organization: "Global Youth Alliance (GYA)",
    year: "2020",
    description:
      "Earned leadership recognition for community contributions, youth engagement, and organizational impact.",
    logo: null,
  },
  {
    title: "National Science Olympiad Award",
    organization: "National Science Competition",
    year: "2018",
    description:
      "Ranked 5th place nationally in the National Science Olympiad competition.",
    logo: null,
  },
];

const milestones = [
  {
    title: "BIIN Bangladesh Innovation Award — Champion",
    subtitle: "Sokrio DMS • Sokrio Technologies Ltd.",
    caption:
      "Celebrating the Champion trophy in Business Solution for Sokrio DMS at the Bangladesh ICT & Innovation Network (BIIN) Awards.",
    image: "/images/biin-champion-sokrio.jpeg",
    objectPosition: "object-top",
    tag: "Award",
  },
  {
    title: "Enterprise Client Engagement — Mariners Group",
    subtitle: "Stakeholder Management • Sokrio Technologies Ltd.",
    caption:
      "Strategic client meeting and partnership session with Mariners Group leadership, driving data-backed commercial analytics.",
    image: "/images/client-meeting-mariners.jpeg",
    objectPosition: "object-center",
    tag: "Client Meeting",
  },
  {
    title: "B.Sc. Thesis Defense & Graduation",
    subtitle: "American International University-Bangladesh (AIUB)",
    caption:
      "Completed undergraduate CSE thesis on automated code review & recommendation systems (CRRM Model) with CGPA 3.78.",
    image: "/images/graduation-thesis-aiub.jpeg",
    objectPosition: "object-top",
    tag: "Academic Milestone",
  },
];

const Publications = () => {
  const [selectedImage, setSelectedImage] = useState<(typeof milestones)[0] | null>(
    null
  );

  return (
    <section
      id="publications"
      className="py-24 bg-slate-50 border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100/70 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            Research, Recognition &amp; Milestones
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Publications, Awards &amp; Highlights
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Academic publications, verified credentials, national awards, and key enterprise milestones.
          </p>
        </div>

        {/* Honors & Awards Grid */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2.5">
            <span className="p-2 rounded-lg bg-amber-500 text-white">
              <Award className="h-5 w-5" />
            </span>
            Honors &amp; Awards
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {honors.map((honor, idx) => (
              <motion.div
                key={honor.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-300 hover:shadow-md transition-all flex items-start gap-4"
              >
                <div className="w-14 h-14 rounded-xl bg-white border border-slate-200 p-2 flex items-center justify-center shrink-0">
                  {honor.logo ? (
                    <img
                      src={honor.logo}
                      alt={`${honor.organization} logo`}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <Trophy className="h-6 w-6 text-amber-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                      {honor.year}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-1">
                    {honor.title}
                  </h4>
                  <p className="text-xs font-semibold text-blue-700 mb-1.5">
                    {honor.organization}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {honor.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Career & Award Moments Photo Showcase */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2.5">
            <span className="p-2 rounded-lg bg-indigo-600 text-white">
              <Camera className="h-5 w-5" />
            </span>
            Career &amp; Award Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {milestones.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onClick={() => setSelectedImage(item)}
                className="group cursor-pointer bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all flex flex-col"
              >
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover ${item.objectPosition} group-hover:scale-105 transition-transform duration-500`}
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-sm text-white text-xs font-semibold">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs font-semibold text-blue-700 mb-2">
                    {item.subtitle}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Publications & Certifications Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Publications */}
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2.5">
              <span className="p-2 rounded-lg bg-blue-600 text-white">
                <BookOpen className="h-5 w-5" />
              </span>
              Publications
            </h3>
            <div className="space-y-4">
              {publications.map((pub, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-md transition-all"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 mb-2.5">
                    {pub.type}
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-2">
                    {pub.title}
                  </h4>
                  <p className="text-sm font-medium text-slate-700 mb-1">
                    {pub.venue}
                  </p>
                  <p className="text-xs text-slate-500">{pub.authors}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2.5">
              <span className="p-2 rounded-lg bg-emerald-600 text-white">
                <BadgeCheck className="h-5 w-5" />
              </span>
              Verified Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.credentialId}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                      {cert.issuer}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {cert.date}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-mono text-slate-500 mb-3 break-all">
                    Credential ID: {cert.credentialId}
                  </p>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    Verify Certificate
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for full photo view */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedImage(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="bg-slate-900 max-h-[70vh] flex items-center justify-center overflow-hidden">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>
              <div className="p-5">
                <h4 className="text-lg font-bold text-slate-900">
                  {selectedImage.title}
                </h4>
                <p className="text-xs font-semibold text-blue-700 mb-1.5">
                  {selectedImage.subtitle}
                </p>
                <p className="text-sm text-slate-600">{selectedImage.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Publications;

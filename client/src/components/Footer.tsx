import { Linkedin, Github, Mail, Phone } from "lucide-react";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-slate-950 text-white py-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-sm flex items-center justify-center">
                MN
              </span>
              <h3 className="text-xl font-bold tracking-tight">
                Md. Mahadi Hasan Nayeem
              </h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md mb-5">
              Executive, Analytics &amp; Insights at Sokrio Technologies Ltd.
              M.Sc. candidate in Applied Statistics &amp; Data Science at
              Jahangirnagar University. Turning enterprise data into strategic
              decisions.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/mahadihasannayeem/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/mhnayeem001"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="mailto:mhnayem01@gmail.com"
                aria-label="Email"
                className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="tel:+8801638001725"
                aria-label="Phone"
                className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: "about", label: "About" },
                { id: "experience", label: "Experience" },
                { id: "education", label: "Education" },
                { id: "skills", label: "Skills" },
                { id: "projects", label: "Projects" },
                { id: "publications", label: "Credentials" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Core Expertise
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Power BI &amp; Executive Dashboards</li>
              <li>Geospatial / Map-Based Analytics</li>
              <li>SQL, Python &amp; ETL Automation</li>
              <li>Forecasting &amp; Applied Statistics</li>
              <li>Custom Web Analytics (React/Next.js)</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Md. Mahadi Hasan Nayeem. All rights reserved.</p>
          <p>Kuril, Dhaka, Bangladesh</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

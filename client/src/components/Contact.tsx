import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  BarChart3,
  Database,
  Code2,
  Send,
} from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "analysis",
    timeline: "",
    budget: "",
    message: "",
  });

  const projectTypes = [
    { value: "analysis", label: "BI & Dashboards", icon: <BarChart3 className="h-4 w-4" /> },
    { value: "engineering", label: "ETL & Automation", icon: <Database className="h-4 w-4" /> },
    { value: "viz", label: "Custom Web Analytics", icon: <Code2 className="h-4 w-4" /> },
    { value: "other", label: "Advisory / Other", icon: null },
  ];

  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Received",
        description: "Thank you for reaching out. I will review your message and respond within 24 hours.",
      });
      setFormData({
        name: "",
        email: "",
        projectType: "analysis",
        timeline: "",
        budget: "",
        message: "",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Submission Error",
        description: error.message || "Please check your inputs and try again.",
        variant: "destructive",
      });
    },
  });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Valid email required";
    if (!formData.message.trim()) newErrors.message = "Project details are required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      contactMutation.mutate(formData);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  return (
    <section id="contact" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Let&apos;s Build Data-Driven Solutions
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Have an enterprise dashboard, geospatial analysis, or analytics project in mind? Let&apos;s discuss how we can turn your data into clear decisions.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <Card className="border border-slate-200 shadow-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-900">
                  Direct Contact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <a
                  href="mailto:mhnayem01@gmail.com"
                  className="flex items-start gap-4 group"
                >
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Email</h4>
                    <p className="text-sm text-slate-600 group-hover:text-blue-700 transition-colors">
                      mhnayem01@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+8801638001725"
                  className="flex items-start gap-4 group"
                >
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Phone</h4>
                    <p className="text-sm text-slate-600 group-hover:text-blue-700 transition-colors">
                      +880 1638-001725
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Location</h4>
                    <p className="text-sm text-slate-600">
                      Kuril, Dhaka, Bangladesh (Available Globally / Remote)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-slate-200 shadow-sm rounded-2xl bg-slate-50/70">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-900">
                  Professional Profiles
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Connect with me on LinkedIn or explore my open-source BI dashboards and statistical modeling repositories on GitHub.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.linkedin.com/in/mahadihasannayeem/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-white hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </Button>
                  </a>
                  <a
                    href="https://github.com/mhnayeem001"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-white hover:bg-slate-100 hover:text-slate-900"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <Card className="border border-slate-200 shadow-md rounded-2xl">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-slate-900">
                  Send a Message
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Your Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="mt-1.5"
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="email">Work Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="mt-1.5"
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label>Area of Focus</Label>
                    <div className="grid grid-cols-2 gap-2.5 mt-2">
                      {projectTypes.map((type) => (
                        <Button
                          key={type.value}
                          variant={
                            formData.projectType === type.value
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, projectType: type.value })
                          }
                          className={`flex items-center gap-2 justify-start ${
                            formData.projectType === type.value
                              ? "bg-slate-900 hover:bg-slate-800 text-white"
                              : ""
                          }`}
                        >
                          {type.icon}
                          {type.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="timeline">Timeline (Optional)</Label>
                      <Input
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        placeholder="e.g., 2–4 weeks"
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="budget">Budget Range (Optional)</Label>
                      <Input
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        placeholder="e.g., $1,000 – $2,500"
                        className="mt-1.5"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Project Details</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your data goals, KPIs, or dashboard requirements..."
                      className="mt-1.5"
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl gap-2"
                    disabled={contactMutation.isPending}
                  >
                    <Send className="h-4 w-4" />
                    {contactMutation.isPending
                      ? "Sending Inquiry..."
                      : "Send Inquiry"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

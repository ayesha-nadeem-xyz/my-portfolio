"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Mail, Phone, MapPin, Briefcase, GraduationCap, Award } from "lucide-react";

const resumeData = {
  contact: {
    email: "your.email@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
  },
  summary: "Full-stack developer with 5+ years of experience building scalable web applications. Passionate about creating elegant solutions to complex problems using modern technologies.",
  experience: [
    {
      title: "Senior Full-Stack Developer",
      company: "Tech Company Inc.",
      period: "2024 - Present",
      location: "San Francisco, CA",
      description: [
        "Led development of enterprise-scale web applications serving 100k+ users",
        "Architected and implemented microservices using Node.js and Docker",
        "Mentored team of 5 junior developers and conducted code reviews",
        "Improved application performance by 40% through optimization techniques"
      ]
    },
    {
      title: "Full-Stack Developer",
      company: "Startup Studio",
      period: "2022 - 2024",
      location: "San Francisco, CA",
      description: [
        "Built and maintained multiple client projects using React and Next.js",
        "Implemented CI/CD pipelines reducing deployment time by 60%",
        "Developed RESTful APIs and integrated third-party services",
        "Collaborated with design team to create pixel-perfect UIs"
      ]
    },
    {
      title: "Frontend Developer",
      company: "Digital Agency",
      period: "2020 - 2022",
      location: "New York, NY",
      description: [
        "Created responsive web applications for diverse client base",
        "Implemented modern frontend architecture using React and TypeScript",
        "Optimized web performance achieving 95+ Lighthouse scores",
        "Worked closely with UX designers to implement design systems"
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University Name",
      period: "2016 - 2020",
      honors: "Graduated with Honors (GPA: 3.8/4.0)"
    }
  ],
  skills: {
    "Frontend": ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"],
    "Backend": ["Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma", "GraphQL"],
    "DevOps": ["Docker", "AWS", "Vercel", "GitHub Actions", "CI/CD", "Nginx"],
    "Tools": ["Git", "VS Code", "Figma", "Postman", "Jira", "Slack"]
  },
  certifications: [
    "AWS Certified Developer - Associate",
    "MongoDB Certified Developer",
    "Google Analytics Certification"
  ]
};

export default function ResumePage() {
  const handleDownload = () => {
    // In a real application, this would trigger a PDF download
    alert("Resume download would start here. Add your actual resume PDF to /public folder.");
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            My <span className="bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">Resume</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Professional experience, education, and skills
          </p>
          <Button onClick={handleDownload} size="lg" className="group">
            <Download className="mr-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
            Download PDF
          </Button>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <Card className="border-border/40 bg-secondary/20 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex flex-wrap justify-center gap-6 text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>{resumeData.contact.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>{resumeData.contact.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>{resumeData.contact.location}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Briefcase className="mr-2 h-6 w-6 text-purple-500" />
                Professional Summary
              </h2>
              <Card className="border-border/40 bg-secondary/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {resumeData.summary}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Experience */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Briefcase className="mr-2 h-6 w-6 text-purple-500" />
                Work Experience
              </h2>
              <div className="space-y-6">
                {resumeData.experience.map((job, index) => (
                  <Card key={index} className="border-border/40 bg-secondary/20 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-bold">{job.title}</h3>
                          <p className="text-purple-500 font-medium">{job.company}</p>
                        </div>
                        <div className="text-sm text-muted-foreground mt-2 md:mt-0 md:text-right">
                          <p>{job.period}</p>
                          <p>{job.location}</p>
                        </div>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {job.description.map((item, i) => (
                          <li key={i} className="text-muted-foreground flex items-start">
                            <span className="mr-2 text-purple-500">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <GraduationCap className="mr-2 h-6 w-6 text-purple-500" />
                Education
              </h2>
              <div className="space-y-4">
                {resumeData.education.map((edu, index) => (
                  <Card key={index} className="border-border/40 bg-secondary/20 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold">{edu.degree}</h3>
                      <p className="text-purple-500 font-medium">{edu.institution}</p>
                      <p className="text-sm text-muted-foreground mt-1">{edu.period}</p>
                      <p className="text-muted-foreground mt-2">{edu.honors}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold mb-4">Skills</h2>
              <div className="space-y-4">
                {Object.entries(resumeData.skills).map(([category, skills]) => (
                  <Card key={category} className="border-border/40 bg-secondary/20 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-3 text-purple-500">{category}</h3>
                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="bg-secondary/50">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Award className="mr-2 h-6 w-6 text-purple-500" />
                Certifications
              </h2>
              <Card className="border-border/40 bg-secondary/20 backdrop-blur-sm">
                <CardContent className="p-4">
                  <ul className="space-y-2">
                    {resumeData.certifications.map((cert, index) => (
                      <li key={index} className="text-muted-foreground flex items-start">
                        <span className="mr-2 text-purple-500">•</span>
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

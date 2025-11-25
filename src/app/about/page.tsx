"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Palette, Rocket, Database, Cloud, Sparkles } from "lucide-react";

const skills = [
  {
    category: "Frontend",
    icon: Palette,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    icon: Database,
    items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma"],
  },
  {
    category: "DevOps",
    icon: Cloud,
    items: ["Docker", "AWS", "Vercel", "GitHub Actions", "CI/CD"],
  },
  {
    category: "Tools",
    icon: Code,
    items: ["Git", "VS Code", "Figma", "Postman", "Linux"],
  },
];

const timeline = [
  {
    year: "2024",
    title: "Senior Full-Stack Developer",
    company: "Tech Company Inc.",
    description: "Leading development of enterprise web applications using modern stack.",
  },
  {
    year: "2022",
    title: "Full-Stack Developer",
    company: "Startup Studio",
    description: "Built scalable web applications and mentored junior developers.",
  },
  {
    year: "2020",
    title: "Frontend Developer",
    company: "Digital Agency",
    description: "Created responsive and interactive user interfaces for clients.",
  },
  {
    year: "2018",
    title: "Bachelor's in Computer Science",
    company: "University Name",
    description: "Graduated with honors, specialized in web technologies.",
  },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">Me</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A passionate developer with a love for creating beautiful and functional web experiences
          </p>
        </motion.div>

        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-20"
        >
          <Card className="border-border/40 bg-secondary/20 backdrop-blur-sm">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4 mb-4">
                <Sparkles className="h-6 w-6 text-purple-500 mt-1" />
                <h2 className="text-2xl font-bold">My Story</h2>
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Hello! I'm a full-stack developer with over 5 years of experience in building web
                  applications. My journey in tech started with a curiosity about how websites work,
                  which quickly evolved into a passion for creating seamless digital experiences.
                </p>
                <p>
                  I specialize in modern web technologies, with a strong focus on React, Next.js, and
                  TypeScript. I love working on projects that challenge me to think creatively and
                  solve complex problems with elegant solutions.
                </p>
                <p>
                  When I'm not coding, you can find me exploring new technologies, contributing to
                  open-source projects, or sharing my knowledge through blog posts and mentoring.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Skills & Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="border-border/40 bg-secondary/20 backdrop-blur-sm h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <skill.icon className="h-6 w-6 text-purple-500" />
                      <h3 className="text-xl font-semibold">{skill.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item) => (
                        <Badge
                          key={item}
                          variant="secondary"
                          className="bg-secondary/50 hover:bg-secondary"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Experience & Education</h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 to-cyan-600 hidden md:block" />

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="relative"
                >
                  <div className="flex items-start space-x-6">
                    {/* Timeline Dot */}
                    <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-cyan-600 flex-shrink-0 relative z-10">
                      <Rocket className="h-6 w-6 text-white" />
                    </div>

                    {/* Content */}
                    <Card className="flex-1 border-border/40 bg-secondary/20 backdrop-blur-sm">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <h3 className="text-xl font-bold">{item.title}</h3>
                          <Badge variant="outline" className="w-fit mt-2 md:mt-0">
                            {item.year}
                          </Badge>
                        </div>
                        <p className="text-purple-500 font-medium mb-2">{item.company}</p>
                        <p className="text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

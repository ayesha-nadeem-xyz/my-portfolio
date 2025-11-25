"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Mail, Instagram, ExternalLink } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/yourusername",
    description: "Check out my open-source projects and contributions",
    color: "from-gray-600 to-gray-800"
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com/in/yourusername",
    description: "Connect with me professionally",
    color: "from-blue-600 to-blue-800"
  },
  {
    name: "Twitter",
    icon: Twitter,
    href: "https://twitter.com/yourusername",
    description: "Follow me for tech insights and updates",
    color: "from-sky-500 to-sky-700"
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:your.email@example.com",
    description: "Send me an email for collaborations",
    color: "from-purple-600 to-purple-800"
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://instagram.com/yourusername",
    description: "See my creative side and daily updates",
    color: "from-pink-600 to-pink-800"
  }
];

export default function ContactPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-background to-cyan-500/10" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Get In <span className="bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Feel free to reach out through any of these platforms. I'm always open to discussing new projects, creative ideas, or opportunities.
            </p>
          </motion.div>

          {/* Social Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {socialLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <Card className="border-border/40 bg-secondary/20 backdrop-blur-sm h-full group cursor-pointer overflow-hidden relative">
                    {/* Gradient Overlay on Hover */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    />
                    
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className={`p-3 rounded-lg bg-gradient-to-br ${link.color}`}>
                          <link.icon className="h-6 w-6 text-white" />
                        </div>
                        <ExternalLink className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      
                      <h3 className="text-xl font-bold mb-2 group-hover:text-purple-500 transition-colors">
                        {link.name}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm">
                        {link.description}
                      </p>
                    </CardContent>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>

          {/* Alternative Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center"
          >
            <Card className="border-border/40 bg-secondary/20 backdrop-blur-sm">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">
                  Looking for My Resume?
                </h2>
                <p className="text-muted-foreground mb-6">
                  Download my detailed resume or view my complete work history and skills.
                </p>
                <Button asChild size="lg">
                  <a href="/resume">
                    View Resume
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-12 text-center"
          >
            <p className="text-sm text-muted-foreground">
              Available for freelance projects and full-time opportunities
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

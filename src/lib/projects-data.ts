export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  github?: string;
  demo?: string;
  features: string[];
}

export const projects: Project[] = [
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    description: "A full-featured online shopping platform with payment integration",
    longDescription: "A comprehensive e-commerce solution built with Next.js and Stripe. Features include product management, shopping cart, secure checkout, order tracking, and an admin dashboard for managing products and orders.",
    image: "/placeholder-project.jpg",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com",
    demo: "https://demo.com",
    features: [
      "Product catalog with search and filtering",
      "Shopping cart and wishlist functionality",
      "Secure payment processing with Stripe",
      "Order tracking and history",
      "Admin dashboard for product management",
      "Responsive design for all devices"
    ]
  },
  {
    id: "task-management-app",
    title: "Task Management App",
    description: "Collaborative task and project management tool for teams",
    longDescription: "A powerful task management application designed for team collaboration. Built with React and Firebase, it offers real-time updates, drag-and-drop task organization, and team member assignments.",
    image: "/placeholder-project.jpg",
    tags: ["React", "Firebase", "Material-UI", "TypeScript"],
    github: "https://github.com",
    demo: "https://demo.com",
    features: [
      "Real-time collaboration with team members",
      "Drag-and-drop task organization",
      "Project boards and task lists",
      "Due dates and priority levels",
      "File attachments and comments",
      "Activity tracking and notifications"
    ]
  },
  {
    id: "social-media-dashboard",
    title: "Social Media Dashboard",
    description: "Analytics dashboard for managing multiple social media accounts",
    longDescription: "An all-in-one social media management dashboard that provides insights and analytics across multiple platforms. Features automated posting, engagement tracking, and comprehensive analytics.",
    image: "/placeholder-project.jpg",
    tags: ["Next.js", "Chart.js", "REST API", "MongoDB"],
    github: "https://github.com",
    features: [
      "Multi-platform social media integration",
      "Scheduled post management",
      "Engagement analytics and insights",
      "Audience demographics tracking",
      "Custom report generation",
      "Team collaboration features"
    ]
  },
  {
    id: "ai-content-generator",
    title: "AI Content Generator",
    description: "AI-powered tool for generating marketing content and copy",
    longDescription: "An innovative AI-powered content generation tool that helps marketers and content creators produce high-quality copy. Utilizes OpenAI's GPT models to generate various types of marketing content.",
    image: "/placeholder-project.jpg",
    tags: ["Next.js", "OpenAI API", "TypeScript", "Tailwind CSS"],
    demo: "https://demo.com",
    features: [
      "Multiple content type templates",
      "AI-powered text generation",
      "Tone and style customization",
      "Content history and saving",
      "Export to various formats",
      "SEO optimization suggestions"
    ]
  },
  {
    id: "fitness-tracking-app",
    title: "Fitness Tracking App",
    description: "Mobile-first fitness and workout tracking application",
    longDescription: "A comprehensive fitness tracking application designed to help users achieve their health goals. Features workout planning, progress tracking, nutrition logging, and personalized recommendations.",
    image: "/placeholder-project.jpg",
    tags: ["React Native", "Node.js", "MongoDB", "Express"],
    github: "https://github.com",
    features: [
      "Workout planning and tracking",
      "Exercise library with instructions",
      "Progress photos and measurements",
      "Nutrition and calorie tracking",
      "Custom workout programs",
      "Social features and challenges"
    ]
  },
  {
    id: "real-estate-portal",
    title: "Real Estate Portal",
    description: "Property listing and search platform with virtual tours",
    longDescription: "A modern real estate platform that revolutionizes property search with advanced filtering, interactive maps, and virtual tour capabilities. Built for both buyers and real estate agents.",
    image: "/placeholder-project.jpg",
    tags: ["Next.js", "Google Maps API", "PostgreSQL", "Prisma"],
    demo: "https://demo.com",
    features: [
      "Advanced property search and filtering",
      "Interactive map-based browsing",
      "Virtual 360° property tours",
      "Mortgage calculator integration",
      "Agent profiles and contact system",
      "Saved searches and favorites"
    ]
  }
];

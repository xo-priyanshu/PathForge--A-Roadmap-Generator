interface RoadmapGeneratorInput {
  careerGoal: string
  currentLevel: string
  dailyTime: string
  targetTimeline: string
  learningStyle: string
  constraints: string
}

interface Topic {
  name: string
  duration: string
  resources: string[]
  subtopics: string[]
}

interface Phase {
  name: string
  order: number
  description: string
  duration: string
  estimatedHours: number
  topics: Topic[]
  projects: string[]
  estimatedCompletion: string
}

interface Roadmap {
  id: string
  careerGoal: string
  currentLevel: string
  dailyTime: string
  targetTimeline: string
  learningStyle: string
  phases: Phase[]
  createdAt: string
  completionPercentage: number
}

const ROADMAP_TEMPLATES: Record<string, Phase[]> = {
  "Full-Stack Web Developer": [
    {
      name: "Foundation",
      order: 1,
      description: "Master the fundamentals of web development",
      duration: "2-3 weeks",
      estimatedHours: 40,
      topics: [
        {
          name: "HTML & CSS Basics",
          duration: "1 week",
          resources: ["MDN Web Docs", "CSS-Tricks", "Codecademy"],
          subtopics: ["Semantic HTML", "CSS Flexbox", "CSS Grid", "Responsive Design"],
        },
        {
          name: "JavaScript Fundamentals",
          duration: "1-2 weeks",
          resources: ["JavaScript.info", "Eloquent JavaScript", "FreeCodeCamp"],
          subtopics: ["Variables & Types", "Functions", "DOM Manipulation", "Events"],
        },
      ],
      projects: ["Personal Portfolio Website", "Simple Todo App"],
      estimatedCompletion: "Week 3",
    },
    {
      name: "Core",
      order: 2,
      description: "Learn professional web frameworks and backend basics",
      duration: "4-6 weeks",
      estimatedHours: 80,
      topics: [
        {
          name: "React.js",
          duration: "2 weeks",
          resources: ["React Official Docs", "Scrimba React Course", "React Router Docs"],
          subtopics: ["Components", "Hooks", "State Management", "Routing"],
        },
        {
          name: "Backend Basics with Node.js",
          duration: "2 weeks",
          resources: ["Node.js Official Docs", "Express.js Guide", "REST API Best Practices"],
          subtopics: ["Express Server", "Routes & Middleware", "REST APIs", "Error Handling"],
        },
        {
          name: "Databases",
          duration: "1-2 weeks",
          resources: ["SQL Tutorial", "MongoDB University", "Database Design Fundamentals"],
          subtopics: ["SQL Basics", "NoSQL Concepts", "Data Relationships", "Query Optimization"],
        },
      ],
      projects: ["Blog Platform with Backend", "E-commerce Product Page"],
      estimatedCompletion: "Week 9",
    },
    {
      name: "Advanced",
      order: 3,
      description: "Master advanced patterns and deployment",
      duration: "3-4 weeks",
      estimatedHours: 60,
      topics: [
        {
          name: "Advanced React Patterns",
          duration: "1 week",
          resources: ["Advanced React Patterns Course", "Next.js Documentation", "React Query Docs"],
          subtopics: ["Custom Hooks", "Context API", "Code Splitting", "Server-Side Rendering"],
        },
        {
          name: "DevOps & Deployment",
          duration: "1-2 weeks",
          resources: ["Docker Docs", "Vercel Deployment", "GitHub Actions", "AWS Basics"],
          subtopics: ["Docker Containers", "CI/CD Pipelines", "Cloud Hosting", "Environment Management"],
        },
        {
          name: "Performance & Security",
          duration: "1 week",
          resources: ["Web Performance Guide", "OWASP Security", "Lighthouse Optimization"],
          subtopics: ["Caching Strategies", "Security Best Practices", "Code Splitting", "SEO"],
        },
      ],
      projects: ["Full-Stack SaaS Project", "Performance Optimization Case Study"],
      estimatedCompletion: "Week 13",
    },
    {
      name: "Projects",
      order: 4,
      description: "Build portfolio projects and contribute to open source",
      duration: "4-6 weeks",
      estimatedHours: 80,
      topics: [
        {
          name: "Portfolio Projects",
          duration: "2-3 weeks",
          resources: ["GitHub", "Dev.to", "Portfolio Websites Examples"],
          subtopics: ["Project Planning", "Git & GitHub", "Documentation", "README Writing"],
        },
        {
          name: "Open Source Contributions",
          duration: "1-2 weeks",
          resources: ["Open Source Guides", "First Timers Only", "Contribution Guidelines"],
          subtopics: ["Finding Projects", "Code Review", "Collaboration", "Issue Resolution"],
        },
        {
          name: "Interview Preparation",
          duration: "1-2 weeks",
          resources: ["LeetCode", "System Design Primer", "Interview Cake"],
          subtopics: ["Data Structures", "Algorithms", "System Design", "Behavioral Questions"],
        },
      ],
      projects: ["Weather App SaaS", "Social Media Dashboard", "Real-time Chat Application"],
      estimatedCompletion: "Week 19",
    },
  ],
  "Python Data Scientist": [
    {
      name: "Foundation",
      order: 1,
      description: "Master Python and data fundamentals",
      duration: "2-3 weeks",
      estimatedHours: 40,
      topics: [
        {
          name: "Python Basics",
          duration: "1-2 weeks",
          resources: ["Python.org Docs", "Automate the Boring Stuff", "Real Python"],
          subtopics: ["Variables & Data Types", "Functions", "Control Flow", "OOP Basics"],
        },
        {
          name: "Statistics Fundamentals",
          duration: "1 week",
          resources: ["Khan Academy Statistics", "Think Stats", "StatQuest Videos"],
          subtopics: ["Descriptive Statistics", "Probability", "Distributions", "Hypothesis Testing"],
        },
      ],
      projects: ["Data Analysis Report", "Statistical Analysis Project"],
      estimatedCompletion: "Week 3",
    },
    {
      name: "Core",
      order: 2,
      description: "Learn data manipulation and visualization",
      duration: "4-6 weeks",
      estimatedHours: 80,
      topics: [
        {
          name: "NumPy & Pandas",
          duration: "2 weeks",
          resources: ["NumPy Docs", "Pandas Documentation", "DataCamp Courses"],
          subtopics: ["Arrays & Series", "DataFrames", "Data Cleaning", "Aggregation"],
        },
        {
          name: "Data Visualization",
          duration: "1-2 weeks",
          resources: ["Matplotlib Docs", "Seaborn Guide", "Plotly Documentation"],
          subtopics: ["Plotting Basics", "Advanced Visualizations", "Interactivity", "Storytelling"],
        },
        {
          name: "SQL for Data Science",
          duration: "1-2 weeks",
          resources: ["SQL Tutorial", "Mode Analytics SQL", "LeetCode Database"],
          subtopics: ["SELECT Queries", "JOINs", "Aggregations", "Window Functions"],
        },
      ],
      projects: ["Exploratory Data Analysis", "Data Visualization Dashboard"],
      estimatedCompletion: "Week 9",
    },
    {
      name: "Advanced",
      order: 3,
      description: "Master machine learning and modeling",
      duration: "3-4 weeks",
      estimatedHours: 60,
      topics: [
        {
          name: "Scikit-learn & ML Basics",
          duration: "1-2 weeks",
          resources: ["Scikit-learn Docs", "Hands-On ML Book", "Andrew Ng ML Course"],
          subtopics: ["Supervised Learning", "Unsupervised Learning", "Model Evaluation", "Cross-validation"],
        },
        {
          name: "Deep Learning Basics",
          duration: "1 week",
          resources: ["TensorFlow Docs", "Fast.ai Courses", "Deep Learning Specialization"],
          subtopics: ["Neural Networks", "TensorFlow/Keras", "CNNs", "RNNs"],
        },
        {
          name: "Production & Deployment",
          duration: "1 week",
          resources: ["MLOps Guide", "Flask Documentation", "Docker for ML"],
          subtopics: ["Model Serialization", "APIs", "Containerization", "Monitoring"],
        },
      ],
      projects: ["Predictive Modeling Project", "Deep Learning Application"],
      estimatedCompletion: "Week 13",
    },
    {
      name: "Projects",
      order: 4,
      description: "Build end-to-end data science projects",
      duration: "4-6 weeks",
      estimatedHours: 80,
      topics: [
        {
          name: "End-to-End Projects",
          duration: "2-3 weeks",
          resources: ["Kaggle Competitions", "GitHub Datasets", "Real-world Datasets"],
          subtopics: ["Problem Definition", "Data Pipeline", "Modeling", "Evaluation"],
        },
        {
          name: "Portfolio Building",
          duration: "1-2 weeks",
          resources: ["GitHub Pages", "Medium Blog", "Personal Website"],
          subtopics: ["Project Documentation", "Blog Writing", "GitHub Showcase", "LinkedIn"],
        },
        {
          name: "Interview Preparation",
          duration: "1-2 weeks",
          resources: ["StatQuest Interviews", "Data Science Interview Guide", "Leetcode"],
          subtopics: ["Statistics Questions", "SQL Interviews", "Case Studies", "Take-home Tests"],
        },
      ],
      projects: ["Predictive Analytics Project", "NLP Application", "Computer Vision Project"],
      estimatedCompletion: "Week 19",
    },
  ],
}

export function generateRoadmap(input: RoadmapGeneratorInput): Roadmap {
  const template = ROADMAP_TEMPLATES[input.careerGoal] || ROADMAP_TEMPLATES["Full-Stack Web Developer"]

  return {
    id: Math.random().toString(36).substr(2, 9),
    careerGoal: input.careerGoal,
    currentLevel: input.currentLevel,
    dailyTime: input.dailyTime,
    targetTimeline: input.targetTimeline,
    learningStyle: input.learningStyle,
    phases: template,
    createdAt: new Date().toISOString(),
    completionPercentage: 0,
  }
}

export type { Roadmap, Phase, Topic }

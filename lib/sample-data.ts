export const SAMPLE_USERS = [
  {
    id: "user1",
    email: "john@example.com",
    fullName: "John Developer",
    careerGoal: "Full-Stack Web Developer",
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
  },
  {
    id: "user2",
    email: "sarah@example.com",
    fullName: "Sarah Data Scientist",
    careerGoal: "Python Data Scientist",
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
  },
  {
    id: "user3",
    email: "mike@example.com",
    fullName: "Mike Backend Engineer",
    careerGoal: "Java Backend Developer",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
]

export const SAMPLE_ROADMAPS = [
  {
    id: "roadmap1",
    userId: "user1",
    careerGoal: "Full-Stack Web Developer",
    currentLevel: "Intermediate",
    dailyTime: "3-4 hours/day",
    targetTimeline: "3-6 months",
    learningStyle: "Mixed",
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000),
    completionPercentage: 35,
  },
  {
    id: "roadmap2",
    userId: "user2",
    careerGoal: "Python Data Scientist",
    currentLevel: "Beginner",
    dailyTime: "2-3 hours/day",
    targetTimeline: "6-9 months",
    learningStyle: "Video",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    completionPercentage: 15,
  },
  {
    id: "roadmap3",
    userId: "user3",
    careerGoal: "Java Backend Developer",
    currentLevel: "Intermediate",
    dailyTime: "4+ hours/day",
    targetTimeline: "3-4 months",
    learningStyle: "Hands-on",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    completionPercentage: 8,
  },
]

export const ADMIN_STATS = {
  totalUsers: 3,
  totalRoadmaps: 3,
  avgCompletionRate: 19,
  activeUsers24h: 2,
}

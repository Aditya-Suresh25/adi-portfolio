export const siteConfig = {
  title: "Aditya Suresh Dev Portfolio",
  owner: "Aditya Suresh",
  githubUsername: process.env.GITHUB_USERNAME ?? "Aditya-Suresh25",
  url: process.env.NEXT_PUBLIC_SITE_URL,
  links: {
    github: "https://github.com/Aditya-Suresh25",
    linkedin: "https://www.linkedin.com/in/aditya-suresh-a71b65313/",
    email: "mailto:adityasuresh688@gmail.com",
  },
} as const;

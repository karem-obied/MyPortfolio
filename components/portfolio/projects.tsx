import { Button } from "@/components/ui/button"
import { ArrowUpRight, Github } from "lucide-react"
import Link from "next/link"

const featuredProjects = [
  {
    title: "DataPulse Dashboard",
    description:
      "High-performance analytics dashboard handling 10k+ rows with virtualization, infinite scrolling, and server-driven filtering.",
    highlights: [
      "Virtualized rendering",
      "React Query data layer",
      "Performance-first architecture",
    ],
    liveUrl: "https://jocular-malabi-8da790.netlify.app",
    githubUrl: "https://github.com/karem-obied/datapulse-dashboard",
  },
  {
    title: "Problem Miner",
    description:
      "AI-powered system that extracts real-world problems from discussions and converts them into structured startup opportunities.",
    highlights: [
      "Multi-stage data pipeline",
      "Cost-efficient AI processing",
      "Authentication + credit-based system",
    ],
    liveUrl: "https://problemminer.netlify.app/login",
    githubUrl: "https://github.com/karem-obied/problemminer",
  },
]

const otherProjects = [
  {
    title: "Portfolio Website",
    description: "Personal portfolio built with Next.js and Tailwind CSS",
    githubUrl: "https://github.com/karem-obied",
  },
  {
    title: "React Components",
    description: "Collection of reusable React components and hooks",
    githubUrl: "https://github.com/karem-obied",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm text-muted-foreground tracking-wide uppercase mb-4">
          Projects
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-12">
          Featured Work
        </h2>

        {/* Featured Projects */}
        <div className="space-y-8 mb-16">
          {featuredProjects.map((project) => (
            <div
              key={project.title}
              className="group p-6 md:p-8 rounded-lg border border-border bg-card hover:border-foreground/20 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 max-w-2xl">
                    {project.description}
                  </p>
                  <ul className="flex flex-wrap gap-2 mb-6">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center gap-3">
                  <Button asChild variant="outline" size="sm">
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Link>
                  </Button>
                  <Button asChild size="sm">
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-lg font-medium mb-6">Other Projects</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherProjects.map((project) => (
              <Link
                key={project.title}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-lg border border-border bg-card hover:border-foreground/20 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium mb-1 group-hover:text-accent transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

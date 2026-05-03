import { Code2, Database, Gauge, Lock, Server, Wrench } from "lucide-react"

const capabilities = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description: "Build full-stack applications end-to-end",
  },
  {
    icon: Server,
    title: "API Design",
    description: "Design and implement REST APIs",
  },
  {
    icon: Lock,
    title: "Authentication",
    description: "Handle authentication systems",
  },
  {
    icon: Database,
    title: "Database Architecture",
    description: "Work with databases (design + queries)",
  },
  {
    icon: Gauge,
    title: "Performance",
    description: "Optimize frontend performance at scale",
  },
  {
    icon: Wrench,
    title: "Debugging",
    description: "Debug complex frontend/backend issues",
  },
]

export function Capabilities() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm text-muted-foreground tracking-wide uppercase mb-4">
          Capabilities
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-12">
          What I Can Do
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((capability) => (
            <div
              key={capability.title}
              className="group p-6 rounded-lg border border-border bg-card hover:border-foreground/20 transition-colors"
            >
              <capability.icon className="h-5 w-5 text-muted-foreground mb-4" />
              <h3 className="font-medium mb-2">{capability.title}</h3>
              <p className="text-sm text-muted-foreground">
                {capability.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

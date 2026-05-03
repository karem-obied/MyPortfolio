const skillGroups = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Redux"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "Supabase"],
  },
  {
    title: "Tools & Libraries",
    skills: ["React Query", "Zustand", "Tailwind CSS"],
  },
  {
    title: "Concepts",
    skills: [
      "Performance Optimization",
      "System Design",
      "API Design",
      "Database Design",
      "Debugging Complex Systems",
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm text-muted-foreground tracking-wide uppercase mb-4">
          Skills
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-12">
          Technologies & Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-foreground/90"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

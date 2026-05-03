import { GraduationCap } from "lucide-react"

export function Education() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm text-muted-foreground tracking-wide uppercase mb-4">
          Education
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">
          Background
        </h2>
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-secondary">
            <GraduationCap className="h-5 w-5 text-muted-foreground" />
          </div>
          <div>
            <h3 className="font-medium mb-1">Bachelor of Information Technology</h3>
            <p className="text-muted-foreground mb-2">Syrian Virtual University</p>
            <p className="text-sm text-muted-foreground">In Progress</p>
            <p className="text-sm text-muted-foreground mt-4">
              Self-taught developer with hands-on experience building production applications
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

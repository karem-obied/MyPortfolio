import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-sm text-muted-foreground tracking-wide uppercase mb-4">
          Contact
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
          {"Let's Connect"}
        </h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          {"If you'd like to discuss a project or just say hi, I'm always down to chat."}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild variant="outline" size="lg">
            <Link
              href="https://github.com/karem-obied"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link
              href="https://www.linkedin.com/in/karem-obied-27ab29286/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="mailto:contact@example.com">
              <Mail className="mr-2 h-4 w-4" />
              Email
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

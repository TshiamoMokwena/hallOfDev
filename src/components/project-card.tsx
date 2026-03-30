
"use client"

import * as React from "react"
import Link from "next/link"
import { Skull, Github, ExternalLink, Calendar, MoreVertical } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { type Project } from "@/lib/mock-db"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const statusColor = {
    dormant: "bg-slate-500/20 text-slate-400 border-slate-500/30",
    active: "bg-green-500/20 text-green-400 border-green-500/30",
    completed: "bg-accent/20 text-accent border-accent/30",
    abandoned: "bg-red-500/20 text-red-400 border-red-500/30",
  }

  // Use mounted check to avoid hydration mismatch with locale-specific dates
  const formattedDate = mounted 
    ? new Date(project.createdAt).toLocaleDateString()
    : ""

  return (
    <div className="graveyard-card group">
      <div className="tombstone-header flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/50 text-muted-foreground transition-colors group-hover:bg-primary/20 group-hover:text-primary">
            <Skull className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold leading-none">{project.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground h-4">
              {mounted ? `Buried ${formattedDate}` : "Loading date..."}
            </p>
          </div>
        </div>
        <Badge variant="outline" className={cn("text-[10px] font-bold uppercase tracking-widest", statusColor[project.status])}>
          {project.status}
        </Badge>
      </div>

      <div className="space-y-4">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {project.description}
        </p>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            <span>Progress</span>
            <span>{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-1.5 bg-secondary" />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map(tag => (
            <Badge key={tag} variant="secondary" className="rounded-sm bg-secondary/30 text-[10px] font-normal text-muted-foreground">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex gap-3">
            {project.githubRepoUrl && (
              <Link href={project.githubRepoUrl} target="_blank" className="text-muted-foreground hover:text-foreground">
                <Github className="h-4 w-4" />
              </Link>
            )}
            {project.liveUrl && (
              <Link href={project.liveUrl} target="_blank" className="text-muted-foreground hover:text-foreground">
                <ExternalLink className="h-4 w-4" />
              </Link>
            )}
          </div>
          <Link 
            href={`/projects/${project.id}?tenantId=${project.tenantId}`}
            className="text-xs font-bold uppercase tracking-tighter text-accent transition-all hover:translate-x-1 hover:text-accent/80"
          >
            Inspect Remains →
          </Link>
        </div>
      </div>
    </div>
  )
}

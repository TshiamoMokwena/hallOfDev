"use client"

import * as React from "react"
import { DashboardNav } from "@/components/dashboard-nav"
import { ProjectCard } from "@/components/project-card"
import { MOCK_PROJECTS, MOCK_TENANTS } from "@/lib/mock-db"
import { useSearchParams } from "next/navigation"
import { Plus, Filter, Ghost, Activity, Box } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Suspense } from "react"

function DashboardContent() {
  const searchParams = useSearchParams()
  const tenantId = searchParams.get('tenantId') || MOCK_TENANTS[0].id
  
  const activeTenant = MOCK_TENANTS.find(t => t.id === tenantId) || MOCK_TENANTS[0]
  const filteredProjects = MOCK_PROJECTS.filter(p => p.tenantId === tenantId)

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />
      
      <main className="container mx-auto px-4 py-10">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-headline text-4xl font-black tracking-tight text-foreground md:text-5xl">
              THE GRAVEYARD
            </h1>
            <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
              A resting place for the brilliant ideas that never saw the light of day. 
              Currently viewing projects for <span className="font-bold text-accent">@{activeTenant.githubUsername}</span>.
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2 border-border hover:bg-secondary">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus className="h-4 w-4" />
              New Project
            </Button>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col rounded-xl border border-border bg-card/40 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              <Ghost className="h-3.5 w-3.5" />
              <span>Dormant Projects</span>
            </div>
            <div className="mt-2 text-3xl font-bold font-headline">
              {filteredProjects.filter(p => p.status === 'dormant').length}
            </div>
          </div>
          <div className="flex flex-col rounded-xl border border-border bg-card/40 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              <Activity className="h-3.5 w-3.5" />
              <span>Active Efforts</span>
            </div>
            <div className="mt-2 text-3xl font-bold font-headline">
              {filteredProjects.filter(p => p.status === 'active').length}
            </div>
          </div>
          <div className="flex flex-col rounded-xl border border-border bg-card/40 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              <Box className="h-3.5 w-3.5" />
              <span>Storage Used</span>
            </div>
            <div className="mt-2 text-3xl font-bold font-headline">1.2 GB</div>
          </div>
          <div className="flex flex-col rounded-xl border border-border bg-card/40 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              <Plus className="h-3.5 w-3.5 text-accent" />
              <span>Total Value</span>
            </div>
            <div className="mt-2 text-3xl font-bold font-headline">$0.00</div>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="flex h-[400px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-card/20 text-center">
            <Ghost className="mb-4 h-16 w-16 text-muted-foreground/30" />
            <h3 className="text-xl font-bold">A Hollow Tomb</h3>
            <p className="mt-2 text-muted-foreground">This developer identity has no buried projects yet.</p>
            <Button className="mt-6 bg-accent">Start a Project (to bury later)</Button>
          </div>
        )}
      </main>
    </div>
  )
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center bg-background text-muted-foreground">Descending into the catacombs...</div>}>
      <DashboardContent />
    </Suspense>
  )
}

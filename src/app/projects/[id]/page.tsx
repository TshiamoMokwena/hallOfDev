"use client"

import * as React from "react"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import { DashboardNav } from "@/components/dashboard-nav"
import { MOCK_PROJECTS, MOCK_TENANTS } from "@/lib/mock-db"
import { 
  ArrowLeft, 
  Github, 
  ExternalLink, 
  Sparkles, 
  Code2, 
  History, 
  Trash2, 
  Play,
  CheckCircle2,
  Circle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { aiProjectRevivalSuggestions } from "@/ai/flows/ai-project-revival-suggestions"
import { useToast } from "@/hooks/use-toast"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function ProjectPage() {
  const { id } = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  
  const project = MOCK_PROJECTS.find(p => p.id === id)
  const tenantId = searchParams.get('tenantId')
  const [aiSuggestions, setAiSuggestions] = React.useState<any[] | null>(null)
  const [loadingAi, setLoadingAi] = React.useState(false)

  if (!project) return <div>Project not found</div>

  const handleRevive = async () => {
    setLoadingAi(true)
    try {
      const result = await aiProjectRevivalSuggestions({
        projectName: project.name,
        projectDescription: project.description,
        projectStatus: project.status,
        githubRepoUrl: project.githubRepoUrl,
        tags: project.tags,
      })
      setAiSuggestions(result.revivalSuggestions)
      toast({ title: "AI suggestions generated!", description: "Fresh ideas to revive this project are ready." })
    } catch (error) {
      toast({ variant: "destructive", title: "Failed to generate suggestions" })
    } finally {
      setLoadingAi(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />
      
      <main className="container mx-auto px-4 py-8">
        <Button 
          variant="link" 
          onClick={() => router.back()}
          className="mb-6 h-auto p-0 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Graveyard
        </Button>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Column - Details */}
          <div className="lg:col-span-2">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="font-headline text-4xl font-bold tracking-tight">{project.name}</h1>
                  <Badge className="bg-primary/20 text-primary border-primary/30 uppercase tracking-widest text-[10px] font-bold">
                    {project.status}
                  </Badge>
                </div>
                <p className="mt-2 text-lg text-muted-foreground">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="rounded-md bg-secondary/50 text-xs">{tag}</Badge>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2 border-border" asChild>
                  <a href={project.githubRepoUrl} target="_blank"><Github className="h-4 w-4" /> Repo</a>
                </Button>
                <Button className="gap-2 bg-accent hover:bg-accent/90">
                  <Play className="h-4 w-4" /> Resurrect
                </Button>
              </div>
            </div>

            <Tabs defaultValue="readme" className="w-full">
              <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent p-0">
                <TabsTrigger 
                  value="readme" 
                  className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:text-accent"
                >
                  README.md
                </TabsTrigger>
                <TabsTrigger 
                  value="features" 
                  className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:text-accent"
                >
                  Features
                </TabsTrigger>
                <TabsTrigger 
                  value="history" 
                  className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:text-accent"
                >
                  Burial Log
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="readme" className="mt-6">
                <div className="rounded-xl border border-border bg-card/30 p-8">
                  <div className="prose prose-invert max-w-none font-body">
                    <h2 className="mb-4 text-xl font-bold text-foreground"># {project.name}</h2>
                    <p className="text-muted-foreground">This project was initially conceived as a way to solve X. Unfortunately, life got in the way, and it's been sitting in the dark for a while.</p>
                    <h3 className="mt-6 mb-2 text-lg font-bold text-foreground">Getting Started</h3>
                    <div className="rounded-md bg-background p-4 font-code text-sm text-green-400">
                      $ npm install<br />
                      $ npm run dev
                    </div>
                    <p className="mt-4 text-muted-foreground">Last updated: Oct 2023. Contributions are welcome (please?).</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="features" className="mt-6">
                <div className="space-y-3">
                  {[
                    { title: "Authentication System", completed: true },
                    { title: "Dashboard Layout", completed: true },
                    { title: "Database Integration", completed: true },
                    { title: "Real-time Notifications", completed: false },
                    { title: "Export to CSV", completed: false },
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-card/20 p-4 transition-colors hover:bg-card/40">
                      {feature.completed ? <CheckCircle2 className="h-5 w-5 text-accent" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
                      <span className={feature.completed ? "text-foreground" : "text-muted-foreground"}>{feature.title}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - AI & Metadata */}
          <div className="space-y-8">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-4 font-headline text-lg font-bold flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent" />
                AI Project Revival
              </h3>
              <p className="mb-6 text-sm text-muted-foreground leading-relaxed">
                Feeling guilty? Our AI can analyze your burial remains and suggest the fastest path to resurrection.
              </p>
              
              {!aiSuggestions ? (
                <Button 
                  onClick={handleRevive}
                  disabled={loadingAi}
                  className="w-full bg-accent hover:bg-accent/90"
                >
                  {loadingAi ? "Summoning Spirits..." : "Generate Revival Plan"}
                </Button>
              ) : (
                <div className="space-y-4">
                  {aiSuggestions.map((s, i) => (
                    <div key={i} className="rounded-lg border border-accent/20 bg-accent/5 p-4">
                      <h4 className="font-bold text-accent text-sm mb-1">{s.title}</h4>
                      <p className="text-xs text-muted-foreground leading-normal">{s.description}</p>
                      <Badge variant="outline" className="mt-2 text-[9px] uppercase border-accent/30 text-accent">{s.category}</Badge>
                    </div>
                  ))}
                  <Button variant="ghost" onClick={() => setAiSuggestions(null)} className="w-full text-xs text-muted-foreground">Reset Plan</Button>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-4 font-headline text-lg font-bold">Metadata</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <span>Final Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2 bg-secondary" />
                </div>
                
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Stars</span>
                  <span className="font-mono text-sm">12</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Forks</span>
                  <span className="font-mono text-sm">4</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">Last Activity</span>
                  <span className="text-xs text-muted-foreground">12 months ago</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-6">
              <h3 className="mb-2 font-headline text-lg font-bold text-destructive">Danger Zone</h3>
              <p className="mb-4 text-xs text-muted-foreground">Deleting this project will permanently remove its remains from the graveyard.</p>
              <Button variant="outline" className="w-full border-destructive/20 text-destructive hover:bg-destructive hover:text-white">
                <Trash2 className="mr-2 h-4 w-4" />
                Erase Forever
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

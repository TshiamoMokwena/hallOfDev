"use client"

import * as React from "react"
import { ChevronDown, Check, UserCircle, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MOCK_TENANTS, type Tenant } from "@/lib/mock-db"
import { useRouter, useSearchParams } from "next/navigation"

export function TenantSwitcher() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const activeId = searchParams.get('tenantId') || MOCK_TENANTS[0].id
  
  const activeTenant = MOCK_TENANTS.find(t => t.id === activeId) || MOCK_TENANTS[0]

  const handleSelect = (id: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('tenantId', id)
    router.push(`?${params.toString()}`)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          className="w-[200px] justify-between border-border bg-card/50 text-foreground hover:bg-card hover:border-accent/40"
        >
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/20 text-primary">
              <UserCircle className="h-4 w-4" />
            </div>
            <span className="truncate text-xs font-medium">{activeTenant.name}</span>
          </div>
          <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[240px] border-border bg-card p-1 shadow-2xl" align="end">
        <DropdownMenuLabel className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Developer Identities
        </DropdownMenuLabel>
        {MOCK_TENANTS.map((tenant) => (
          <DropdownMenuItem
            key={tenant.id}
            onClick={() => handleSelect(tenant.id)}
            className={cn(
              "flex items-center justify-between rounded-md px-2 py-2 text-sm transition-colors focus:bg-primary/20 focus:text-primary-foreground",
              activeId === tenant.id && "bg-primary/10 text-primary font-medium"
            )}
          >
            <div className="flex flex-col gap-0.5">
              <span>{tenant.name}</span>
              <span className="text-[10px] text-muted-foreground">@{tenant.githubUsername}</span>
            </div>
            {activeId === tenant.id && <Check className="h-4 w-4 text-accent" />}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator className="bg-border" />
        <DropdownMenuItem className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-sm text-accent hover:bg-accent/10 focus:bg-accent/10">
          <Plus className="h-4 w-4" />
          <span>Add Identity</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

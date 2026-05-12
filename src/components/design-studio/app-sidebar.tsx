"use client"

import {
  BookOpenIcon,
  LayoutDashboardIcon,
  PaletteIcon,
  ShapesIcon,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"

/**
 * DESIGNER START: Left navigation
 * ---------------------------------------------------------------------------
 * - Rename groups and items to match your product IA.
 * - `isActive` highlights the current section (this template has one route).
 * - `tooltip` text shows when the sidebar is collapsed to icon mode — keep it short.
 * - Swap icons from `lucide-react` or use your own SVGs (match size ~16px).
 * - For multi-page apps, use SidebarMenuButton `render` with `next/link` instead of `<button>`.
 */
export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" variant="sidebar">
      {/* DESIGNER: Brand / product mark — adjust typography and spacing in className */}
      <SidebarHeader className="gap-2 border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-1 py-0.5 group-data-[collapsible=icon]:justify-center">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground font-semibold text-xs">
            DS
          </div>
          <div className="grid min-w-0 flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate font-semibold">Design studio</span>
            <span className="truncate text-xs text-muted-foreground">
              shadcn template
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Explore</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive
                  tooltip="Overview"
                  className="font-medium"
                >
                  <LayoutDashboardIcon />
                  <span>Overview</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Components">
                  <ShapesIcon />
                  <span>Components</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Theming">
                  <PaletteIcon />
                  <span>Theming</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Resources">
                  <BookOpenIcon />
                  <span>Resources</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      {/* DESIGNER: Footer slot — e.g. environment pill, docs link, or user switcher */}
      <SidebarFooter className="p-2">
        <p className="px-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
          Edit nav labels and icons in{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[0.65rem]">
            app-sidebar.tsx
          </code>
        </p>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const activity = [
  { title: "Adjusted primary token", time: "Today · 9:14" },
  { title: "Tried `outline` buttons in header", time: "Yesterday · 16:02" },
  { title: "Increased card corner radius", time: "Mon · 11:40" },
  { title: "Dark mode pass on sidebar", time: "Sun · 18:22" },
  { title: "Replaced placeholder copy", time: "Sun · 10:05" },
]

/**
 * DESIGNER START: Main page (`src/app/page.tsx`)
 * ---------------------------------------------------------------------------
 * This route is intentionally a single playground page. Compose sections with
 * shadcn primitives, then refine spacing and typography with Tailwind utilities.
 * For new screens later, add routes under `src/app/` — keep shared chrome in
 * `design-studio-shell.tsx` or move it into a route group layout.
 */
export default function HomePage() {
  return (
    <div className="flex flex-col gap-10">
      {/* DESIGNER: Page hero — headline scale, supporting text, vertical rhythm */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Template</Badge>
          <Badge variant="outline">Next.js 16</Badge>
          <Badge variant="secondary">Tailwind v4</Badge>
        </div>
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Build UI with shadcn components
        </h1>
        <p className="max-w-2xl text-pretty text-muted-foreground leading-relaxed">
          Use this page to experiment with buttons, cards, forms, and layout
          chrome. Global colors and radii live in{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm">
            globals.css
          </code>
          ; navigation and headers are in{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm">
            src/components/design-studio/
          </code>
          .
        </p>
      </section>

      <Separator />

      {/* DESIGNER: Primary grid — change `md:grid-cols-*` and `gap-*` for density */}
      <section className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Actions</CardTitle>
            <CardDescription>
              Button variants map to your semantic `primary` and `secondary`
              tokens.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </CardContent>
          <CardFooter className="text-xs text-muted-foreground">
            Edit variants in{" "}
            <code className="rounded bg-muted px-1 py-0.5">button.tsx</code> if
            you need new styles.
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Form controls</CardTitle>
            <CardDescription>
              Pair labels with inputs; spacing uses Tailwind gap utilities.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="project">Project name</Label>
              <Input
                id="project"
                placeholder="e.g. Marketing site refresh"
                autoComplete="off"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Input id="notes" placeholder="Short description for the team" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Form controls</CardTitle>
            <CardDescription>
              Pair labels with inputs; spacing uses Tailwind gap utilities.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="project">Project name</Label>
              <Input
                id="project"
                placeholder="e.g. Marketing site refresh"
                autoComplete="off"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Input id="notes" placeholder="Short description for the team" />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* DESIGNER: ScrollArea — fixed height demos a scrollable region inside the page */}
      <Card>
        <CardHeader>
          <CardTitle>Recent activity</CardTitle>
          <CardDescription>
            ScrollArea wraps long lists when the viewport should stay fixed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-48 rounded-lg border border-border pr-3">
            <ul className="space-y-3 p-4">
              {activity.map((row) => (
                <li
                  key={row.title}
                  className="flex flex-col gap-0.5 rounded-md border border-transparent px-2 py-1.5 hover:bg-muted/60"
                >
                  <span className="text-sm font-medium leading-none">
                    {row.title}
                  </span>
                  <span className="text-xs text-muted-foreground">{row.time}</span>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}

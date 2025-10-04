import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CircleAlert as AlertCircle, CircleCheck as CheckCircle2, GitBranch, MessageSquare, User, Clock } from "lucide-react"
import Link from "next/link"

const mockIssues = [
  {
    id: 1,
    number: 234,
    title: "Button component does not handle disabled state correctly",
    author: "user123",
    status: "open",
    labels: ["bug", "priority:high", "component:button"],
    comments: 12,
    createdAt: "2 hours ago",
    assignee: "maintainer1"
  },
  {
    id: 2,
    number: 233,
    title: "Add dark mode support to all components",
    author: "designer99",
    status: "open",
    labels: ["enhancement", "good-first-issue"],
    comments: 5,
    createdAt: "5 hours ago",
    assignee: null
  },
  {
    id: 3,
    number: 232,
    title: "Documentation needs improvement for Modal component",
    author: "dev_user",
    status: "open",
    labels: ["documentation", "help-wanted"],
    comments: 3,
    createdAt: "1 day ago",
    assignee: "maintainer2"
  },
  {
    id: 4,
    number: 231,
    title: "Memory leak in DataTable when sorting large datasets",
    author: "perf_tester",
    status: "open",
    labels: ["bug", "priority:critical", "performance"],
    comments: 18,
    createdAt: "2 days ago",
    assignee: "maintainer1"
  },
  {
    id: 5,
    number: 230,
    title: "Add TypeScript type definitions for all props",
    author: "ts_enthusiast",
    status: "closed",
    labels: ["enhancement", "typescript"],
    comments: 8,
    createdAt: "3 days ago",
    assignee: null
  }
]

const labelColors: Record<string, string> = {
  bug: "bg-red-500/10 text-red-500 border-red-500/20",
  enhancement: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  documentation: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  "good-first-issue": "bg-green-500/10 text-green-500 border-green-500/20",
  "help-wanted": "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  "priority:high": "bg-orange-500/10 text-orange-500 border-orange-500/20",
  "priority:critical": "bg-red-600/10 text-red-600 border-red-600/20",
  performance: "bg-pink-500/10 text-pink-500 border-pink-500/20",
  typescript: "bg-blue-600/10 text-blue-600 border-blue-600/20",
  "component:button": "bg-slate-500/10 text-slate-500 border-slate-500/20",
}

export default function IssuesPage() {
  const openIssues = mockIssues.filter(i => i.status === "open")
  const closedIssues = mockIssues.filter(i => i.status === "closed")

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-muted-foreground" />
              <h1 className="text-2xl font-bold">
                <Link href="/react-community" className="text-muted-foreground hover:underline">
                  react-community
                </Link>
                <span className="mx-1">/</span>
                <Link href="/react-community/awesome-react-components" className="hover:underline">
                  awesome-react-components
                </Link>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm border-b">
            <Link
              href="/react-community/awesome-react-components"
              className="px-4 py-3 hover:border-b-2 border-transparent hover:border-foreground"
            >
              <span className="flex items-center gap-2">
                Code
              </span>
            </Link>
            <Link
              href="/react-community/awesome-react-components/issues"
              className="px-4 py-3 border-b-2 border-foreground font-semibold"
            >
              <span className="flex items-center gap-2">
                Issues
                <Badge variant="secondary">{openIssues.length}</Badge>
              </span>
            </Link>
            <Link
              href="/react-community/awesome-react-components/pulls"
              className="px-4 py-3 hover:border-b-2 border-transparent hover:border-foreground"
            >
              <span className="flex items-center gap-2">
                Pull requests
              </span>
            </Link>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <Input
              type="search"
              placeholder="Search issues..."
              className="flex-1"
            />
            <div className="flex gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Label" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All labels</SelectItem>
                  <SelectItem value="bug">Bug</SelectItem>
                  <SelectItem value="enhancement">Enhancement</SelectItem>
                  <SelectItem value="documentation">Documentation</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Sort" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Newest</SelectItem>
                  <SelectItem value="oldest">Oldest</SelectItem>
                  <SelectItem value="most-commented">Most commented</SelectItem>
                  <SelectItem value="least-commented">Least commented</SelectItem>
                </SelectContent>
              </Select>
              <Button>New issue</Button>
            </div>
          </div>

          <Tabs defaultValue="open" className="space-y-4">
            <TabsList>
              <TabsTrigger value="open" className="gap-2">
                <AlertCircle className="h-4 w-4" />
                {openIssues.length} Open
              </TabsTrigger>
              <TabsTrigger value="closed" className="gap-2">
                <CheckCircle2 className="h-4 w-4" />
                {closedIssues.length} Closed
              </TabsTrigger>
            </TabsList>

            <TabsContent value="open" className="space-y-0">
              <Card className="divide-y">
                {openIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="p-4 hover:bg-accent/50 transition-colors cursor-pointer"
                  >
                    <div className="flex gap-4">
                      <AlertCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-1" />
                      <div className="flex-1 space-y-2">
                        <div className="space-y-1">
                          <Link
                            href={`/react-community/awesome-react-components/issues/${issue.number}`}
                            className="font-semibold hover:text-blue-500"
                          >
                            {issue.title}
                          </Link>
                          <div className="flex flex-wrap items-center gap-2">
                            {issue.labels.map((label) => (
                              <Badge
                                key={label}
                                variant="outline"
                                className={labelColors[label] || ""}
                              >
                                {label}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>
                            #{issue.number} opened {issue.createdAt} by {issue.author}
                          </span>
                          {issue.assignee && (
                            <span className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              Assigned to {issue.assignee}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MessageSquare className="h-4 w-4" />
                        <span>{issue.comments}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </Card>
            </TabsContent>

            <TabsContent value="closed" className="space-y-0">
              <Card className="divide-y">
                {closedIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="p-4 hover:bg-accent/50 transition-colors cursor-pointer"
                  >
                    <div className="flex gap-4">
                      <CheckCircle2 className="h-5 w-5 text-purple-500 flex-shrink-0 mt-1" />
                      <div className="flex-1 space-y-2">
                        <div className="space-y-1">
                          <Link
                            href={`/react-community/awesome-react-components/issues/${issue.number}`}
                            className="font-semibold hover:text-blue-500"
                          >
                            {issue.title}
                          </Link>
                          <div className="flex flex-wrap items-center gap-2">
                            {issue.labels.map((label) => (
                              <Badge
                                key={label}
                                variant="outline"
                                className={labelColors[label] || ""}
                              >
                                {label}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>
                            #{issue.number} by {issue.author} was closed {issue.createdAt}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MessageSquare className="h-4 w-4" />
                        <span>{issue.comments}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

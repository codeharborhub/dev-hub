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
import { GitPullRequest, GitMerge, GitBranch, MessageSquare, User, CircleCheck as CheckCircle2, Circle as XCircle, Clock } from "lucide-react"
import Link from "next/link"

const mockPullRequests = [
  {
    id: 1,
    number: 456,
    title: "Add new DatePicker component with calendar integration",
    author: "contributor1",
    status: "open",
    labels: ["enhancement", "component"],
    comments: 15,
    reviews: { approved: 2, changesRequested: 0, pending: 1 },
    createdAt: "3 hours ago",
    sourceBranch: "feature/date-picker",
    targetBranch: "main",
    additions: 245,
    deletions: 12,
    files: 8
  },
  {
    id: 2,
    number: 455,
    title: "Fix TypeScript type definitions for Button props",
    author: "dev_master",
    status: "open",
    labels: ["bug", "typescript"],
    comments: 7,
    reviews: { approved: 1, changesRequested: 1, pending: 0 },
    createdAt: "1 day ago",
    sourceBranch: "fix/button-types",
    targetBranch: "main",
    additions: 34,
    deletions: 28,
    files: 3
  },
  {
    id: 3,
    number: 454,
    title: "Update documentation with new examples",
    author: "docs_writer",
    status: "open",
    labels: ["documentation"],
    comments: 4,
    reviews: { approved: 3, changesRequested: 0, pending: 0 },
    createdAt: "2 days ago",
    sourceBranch: "docs/update-examples",
    targetBranch: "main",
    additions: 156,
    deletions: 45,
    files: 12
  },
  {
    id: 4,
    number: 453,
    title: "Refactor Modal component for better performance",
    author: "perf_optimizer",
    status: "merged",
    labels: ["enhancement", "performance"],
    comments: 22,
    reviews: { approved: 4, changesRequested: 0, pending: 0 },
    createdAt: "3 days ago",
    sourceBranch: "refactor/modal",
    targetBranch: "main",
    additions: 189,
    deletions: 234,
    files: 5,
    mergedAt: "1 day ago"
  },
  {
    id: 5,
    number: 452,
    title: "Add accessibility improvements to all form components",
    author: "a11y_champion",
    status: "closed",
    labels: ["accessibility", "enhancement"],
    comments: 11,
    reviews: { approved: 2, changesRequested: 1, pending: 0 },
    createdAt: "5 days ago",
    sourceBranch: "feature/a11y-forms",
    targetBranch: "main",
    additions: 312,
    deletions: 89,
    files: 15
  }
]

const labelColors: Record<string, string> = {
  bug: "bg-red-500/10 text-red-500 border-red-500/20",
  enhancement: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  documentation: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  component: "bg-green-500/10 text-green-500 border-green-500/20",
  typescript: "bg-blue-600/10 text-blue-600 border-blue-600/20",
  performance: "bg-pink-500/10 text-pink-500 border-pink-500/20",
  accessibility: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
}

export default function PullRequestsPage() {
  const openPRs = mockPullRequests.filter(pr => pr.status === "open")
  const mergedPRs = mockPullRequests.filter(pr => pr.status === "merged")
  const closedPRs = mockPullRequests.filter(pr => pr.status === "closed")

  const renderPRCard = (pr: typeof mockPullRequests[0]) => (
    <div
      key={pr.id}
      className="p-4 hover:bg-accent/50 transition-colors cursor-pointer"
    >
      <div className="flex gap-4">
        <div className="flex-shrink-0 mt-1">
          {pr.status === "merged" ? (
            <GitMerge className="h-5 w-5 text-purple-500" />
          ) : pr.status === "closed" ? (
            <GitPullRequest className="h-5 w-5 text-red-500" />
          ) : (
            <GitPullRequest className="h-5 w-5 text-green-500" />
          )}
        </div>
        <div className="flex-1 space-y-2">
          <div className="space-y-1">
            <Link
              href={`/react-community/awesome-react-components/pull/${pr.number}`}
              className="font-semibold hover:text-blue-500"
            >
              {pr.title}
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              {pr.labels.map((label) => (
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
          <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
            <span>
              #{pr.number} {pr.status === "merged" ? "merged" : pr.status === "closed" ? "closed" : "opened"} {pr.createdAt} by {pr.author}
            </span>
            <span className="flex items-center gap-1">
              <GitBranch className="h-3 w-3" />
              {pr.sourceBranch} → {pr.targetBranch}
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            {pr.reviews.approved > 0 && (
              <span className="flex items-center gap-1 text-green-500">
                <CheckCircle2 className="h-4 w-4" />
                {pr.reviews.approved} approved
              </span>
            )}
            {pr.reviews.changesRequested > 0 && (
              <span className="flex items-center gap-1 text-red-500">
                <XCircle className="h-4 w-4" />
                {pr.reviews.changesRequested} changes requested
              </span>
            )}
            {pr.reviews.pending > 0 && (
              <span className="flex items-center gap-1 text-yellow-500">
                <Clock className="h-4 w-4" />
                {pr.reviews.pending} pending
              </span>
            )}
            <span className="text-muted-foreground">
              +{pr.additions} -{pr.deletions}
            </span>
            <span className="text-muted-foreground">
              {pr.files} files
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MessageSquare className="h-4 w-4" />
          <span>{pr.comments}</span>
        </div>
      </div>
    </div>
  )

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
              className="px-4 py-3 hover:border-b-2 border-transparent hover:border-foreground"
            >
              <span className="flex items-center gap-2">
                Issues
              </span>
            </Link>
            <Link
              href="/react-community/awesome-react-components/pulls"
              className="px-4 py-3 border-b-2 border-foreground font-semibold"
            >
              <span className="flex items-center gap-2">
                Pull requests
                <Badge variant="secondary">{openPRs.length}</Badge>
              </span>
            </Link>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <Input
              type="search"
              placeholder="Search pull requests..."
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
                  <SelectItem value="recently-updated">Recently updated</SelectItem>
                </SelectContent>
              </Select>
              <Button>New pull request</Button>
            </div>
          </div>

          <Tabs defaultValue="open" className="space-y-4">
            <TabsList>
              <TabsTrigger value="open" className="gap-2">
                <GitPullRequest className="h-4 w-4" />
                {openPRs.length} Open
              </TabsTrigger>
              <TabsTrigger value="merged" className="gap-2">
                <GitMerge className="h-4 w-4" />
                {mergedPRs.length} Merged
              </TabsTrigger>
              <TabsTrigger value="closed" className="gap-2">
                <XCircle className="h-4 w-4" />
                {closedPRs.length} Closed
              </TabsTrigger>
            </TabsList>

            <TabsContent value="open" className="space-y-0">
              <Card className="divide-y">
                {openPRs.map(renderPRCard)}
              </Card>
            </TabsContent>

            <TabsContent value="merged" className="space-y-0">
              <Card className="divide-y">
                {mergedPRs.map(renderPRCard)}
              </Card>
            </TabsContent>

            <TabsContent value="closed" className="space-y-0">
              <Card className="divide-y">
                {closedPRs.map(renderPRCard)}
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

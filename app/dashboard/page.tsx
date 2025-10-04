"use client"

import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { GitBranch, Star, GitFork, GitPullRequest, CircleAlert as AlertCircle, GitCommitVertical as GitCommit, TrendingUp, Clock, Code as Code2 } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="container px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Your personalized development workspace
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Repositories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <p className="text-xs text-muted-foreground mt-1">
                  +2 this month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Stars
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground mt-1">
                  +89 this week
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Open Issues
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">18</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Across all repos
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Pull Requests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">7</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Awaiting review
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      type: "push",
                      repo: "my-app",
                      action: "Pushed 3 commits to main",
                      time: "2 hours ago",
                      icon: GitCommit
                    },
                    {
                      type: "pr",
                      repo: "design-system",
                      action: "Opened pull request #45",
                      time: "5 hours ago",
                      icon: GitPullRequest
                    },
                    {
                      type: "star",
                      repo: "awesome-react",
                      action: "Starred repository",
                      time: "1 day ago",
                      icon: Star
                    },
                    {
                      type: "issue",
                      repo: "web-framework",
                      action: "Commented on issue #234",
                      time: "2 days ago",
                      icon: AlertCircle
                    },
                    {
                      type: "fork",
                      repo: "ml-toolkit",
                      action: "Forked repository",
                      time: "3 days ago",
                      icon: GitFork
                    }
                  ].map((activity, index) => (
                    <div key={index} className="flex gap-4 items-start">
                      <div className="mt-1">
                        <activity.icon className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm">
                          <span className="font-medium">{activity.action}</span>
                          {" in "}
                          <Link href={`/repo/${activity.repo}`} className="text-blue-500 hover:underline">
                            {activity.repo}
                          </Link>
                        </p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GitBranch className="h-5 w-5" />
                    Your Repositories
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      name: "my-app",
                      description: "Full-stack web application",
                      language: "TypeScript",
                      color: "#3178c6",
                      stars: 234,
                      forks: 45,
                      updated: "2 hours ago",
                      private: false
                    },
                    {
                      name: "design-system",
                      description: "Reusable component library",
                      language: "React",
                      color: "#61dafb",
                      stars: 567,
                      forks: 89,
                      updated: "1 day ago",
                      private: false
                    },
                    {
                      name: "api-server",
                      description: "RESTful API backend",
                      language: "Node.js",
                      color: "#68a063",
                      stars: 123,
                      forks: 23,
                      updated: "3 days ago",
                      private: true
                    }
                  ].map((repo, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:bg-accent/50 transition-colors cursor-pointer">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center gap-2">
                              <Link href={`/repo/${repo.name}`} className="font-semibold hover:text-blue-500">
                                {repo.name}
                              </Link>
                              {repo.private && (
                                <Badge variant="secondary" className="text-xs">Private</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{repo.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <div
                              className="h-3 w-3 rounded-full"
                              style={{ backgroundColor: repo.color }}
                            />
                            <span>{repo.language}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4" />
                            <span>{repo.stars}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <GitFork className="h-4 w-4" />
                            <span>{repo.forks}</span>
                          </div>
                          <span>Updated {repo.updated}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/repositories">View all repositories</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Trending
                  </CardTitle>
                  <CardDescription>Repositories trending today</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      name: "awesome-ai",
                      owner: "ml-community",
                      stars: 45000,
                      language: "Python",
                      color: "#3572A5"
                    },
                    {
                      name: "web-framework",
                      owner: "dev-team",
                      stars: 28000,
                      language: "JavaScript",
                      color: "#f1e05a"
                    },
                    {
                      name: "design-tokens",
                      owner: "designers",
                      stars: 15000,
                      language: "TypeScript",
                      color: "#3178c6"
                    }
                  ].map((repo, index) => (
                    <div key={index} className="space-y-2 pb-4 border-b last:border-0 last:pb-0">
                      <Link href={`/${repo.owner}/${repo.name}`} className="space-y-1 block hover:text-blue-500">
                        <div className="flex items-center gap-1 text-sm">
                          <span className="text-muted-foreground">{repo.owner}</span>
                          <span className="text-muted-foreground">/</span>
                          <span className="font-semibold">{repo.name}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <div
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: repo.color }}
                            />
                            <span>{repo.language}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            <span>{repo.stars.toLocaleString()}</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5" />
                    Your Issues
                  </CardTitle>
                  <CardDescription>Issues assigned to you</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    {
                      repo: "my-app",
                      title: "Fix navigation bug",
                      number: 23,
                      labels: ["bug", "priority:high"]
                    },
                    {
                      repo: "design-system",
                      title: "Add dark mode to Button",
                      number: 45,
                      labels: ["enhancement"]
                    },
                    {
                      repo: "api-server",
                      title: "Update dependencies",
                      number: 12,
                      labels: ["maintenance"]
                    }
                  ].map((issue, index) => (
                    <Link
                      key={index}
                      href={`/repo/${issue.repo}/issues/${issue.number}`}
                      className="block p-3 border rounded-lg hover:bg-accent/50 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="h-4 w-4 text-green-500" />
                          <span className="text-sm font-medium">{issue.title}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {issue.repo} #{issue.number}
                        </div>
                      </div>
                    </Link>
                  ))}
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/issues">View all issues</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GitPullRequest className="h-5 w-5" />
                    Your Pull Requests
                  </CardTitle>
                  <CardDescription>PRs awaiting review</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    {
                      repo: "design-system",
                      title: "Add new components",
                      number: 45,
                      reviews: 2
                    },
                    {
                      repo: "my-app",
                      title: "Update routing logic",
                      number: 78,
                      reviews: 0
                    }
                  ].map((pr, index) => (
                    <Link
                      key={index}
                      href={`/repo/${pr.repo}/pull/${pr.number}`}
                      className="block p-3 border rounded-lg hover:bg-accent/50 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <GitPullRequest className="h-4 w-4 text-green-500" />
                          <span className="text-sm font-medium">{pr.title}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{pr.repo} #{pr.number}</span>
                          <span>{pr.reviews} reviews</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/pulls">View all pull requests</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

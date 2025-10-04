import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { GitBranch, Star, GitFork, TrendingUp, Clock } from "lucide-react"

const mockRepositories = [
  {
    id: 1,
    name: "awesome-react-components",
    owner: "react-community",
    description: "A curated list of React components and libraries",
    stars: 45000,
    forks: 8900,
    language: "TypeScript",
    color: "#3178c6",
    topics: ["react", "components", "ui", "typescript"],
    updatedAt: "2 hours ago"
  },
  {
    id: 2,
    name: "neural-networks-from-scratch",
    owner: "ml-masters",
    description: "Building neural networks from scratch in Python",
    stars: 32000,
    forks: 5400,
    language: "Python",
    color: "#3572A5",
    topics: ["machine-learning", "ai", "neural-networks", "python"],
    updatedAt: "5 hours ago"
  },
  {
    id: 3,
    name: "modern-web-framework",
    owner: "webdev-team",
    description: "A modern, fast web framework for Node.js",
    stars: 28000,
    forks: 3200,
    language: "JavaScript",
    color: "#f1e05a",
    topics: ["nodejs", "framework", "backend", "api"],
    updatedAt: "1 day ago"
  },
  {
    id: 4,
    name: "rust-game-engine",
    owner: "game-devs",
    description: "High-performance game engine written in Rust",
    stars: 24000,
    forks: 2800,
    language: "Rust",
    color: "#dea584",
    topics: ["rust", "game-engine", "graphics", "3d"],
    updatedAt: "3 hours ago"
  },
  {
    id: 5,
    name: "cloud-native-platform",
    owner: "cloud-tech",
    description: "Complete platform for cloud-native applications",
    stars: 19000,
    forks: 2100,
    language: "Go",
    color: "#00ADD8",
    topics: ["golang", "cloud", "kubernetes", "devops"],
    updatedAt: "6 hours ago"
  },
  {
    id: 6,
    name: "design-tokens",
    owner: "design-systems",
    description: "Universal design tokens for consistent UI across platforms",
    stars: 15000,
    forks: 1800,
    language: "TypeScript",
    color: "#3178c6",
    topics: ["design-system", "tokens", "css", "design"],
    updatedAt: "12 hours ago"
  }
]

export default function ExplorePage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="container px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold">Explore</h1>
            <p className="text-lg text-muted-foreground">
              Discover repositories, projects, and developers from around the world
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <Input
              type="search"
              placeholder="Search repositories..."
              className="flex-1"
            />
            <div className="flex gap-2">
              <Select defaultValue="stars">
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="stars">Most stars</SelectItem>
                  <SelectItem value="forks">Most forks</SelectItem>
                  <SelectItem value="updated">Recently updated</SelectItem>
                  <SelectItem value="created">Recently created</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All languages</SelectItem>
                  <SelectItem value="typescript">TypeScript</SelectItem>
                  <SelectItem value="python">Python</SelectItem>
                  <SelectItem value="javascript">JavaScript</SelectItem>
                  <SelectItem value="rust">Rust</SelectItem>
                  <SelectItem value="go">Go</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Tabs defaultValue="trending" className="space-y-6">
            <TabsList>
              <TabsTrigger value="trending" className="gap-2">
                <TrendingUp className="h-4 w-4" />
                Trending
              </TabsTrigger>
              <TabsTrigger value="recent" className="gap-2">
                <Clock className="h-4 w-4" />
                Recent
              </TabsTrigger>
              <TabsTrigger value="topics">Topics</TabsTrigger>
            </TabsList>

            <TabsContent value="trending" className="space-y-4">
              {mockRepositories.map((repo) => (
                <Card key={repo.id} className="hover:bg-accent/50 transition-colors cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-3 flex-1">
                        <div className="flex items-center gap-2">
                          <GitBranch className="h-4 w-4 text-muted-foreground" />
                          <CardTitle className="text-xl">
                            <span className="text-muted-foreground">{repo.owner}</span>
                            <span className="mx-1">/</span>
                            <span className="hover:underline">{repo.name}</span>
                          </CardTitle>
                        </div>
                        <CardDescription className="text-base">
                          {repo.description}
                        </CardDescription>
                        <div className="flex flex-wrap items-center gap-2">
                          {repo.topics.map((topic) => (
                            <Badge key={topic} variant="secondary" className="cursor-pointer hover:bg-secondary/80">
                              {topic}
                            </Badge>
                          ))}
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
                            <span>{repo.stars.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <GitFork className="h-4 w-4" />
                            <span>{repo.forks.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>Updated {repo.updatedAt}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Star className="h-4 w-4 mr-1" />
                        Star
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="recent" className="space-y-4">
              {mockRepositories.slice().reverse().map((repo) => (
                <Card key={repo.id} className="hover:bg-accent/50 transition-colors cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-3 flex-1">
                        <div className="flex items-center gap-2">
                          <GitBranch className="h-4 w-4 text-muted-foreground" />
                          <CardTitle className="text-xl">
                            <span className="text-muted-foreground">{repo.owner}</span>
                            <span className="mx-1">/</span>
                            <span className="hover:underline">{repo.name}</span>
                          </CardTitle>
                        </div>
                        <CardDescription className="text-base">
                          {repo.description}
                        </CardDescription>
                        <div className="flex flex-wrap items-center gap-2">
                          {repo.topics.map((topic) => (
                            <Badge key={topic} variant="secondary" className="cursor-pointer hover:bg-secondary/80">
                              {topic}
                            </Badge>
                          ))}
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
                            <span>{repo.stars.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <GitFork className="h-4 w-4" />
                            <span>{repo.forks.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>Updated {repo.updatedAt}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Star className="h-4 w-4 mr-1" />
                        Star
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="topics" className="space-y-4">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "react", count: 150000, description: "A JavaScript library for building user interfaces" },
                  { name: "machine-learning", count: 120000, description: "Machine learning and AI projects" },
                  { name: "typescript", count: 98000, description: "TypeScript projects and libraries" },
                  { name: "nodejs", count: 87000, description: "Node.js backend and server-side projects" },
                  { name: "python", count: 95000, description: "Python programming language projects" },
                  { name: "rust", count: 45000, description: "Rust programming language projects" },
                  { name: "cloud", count: 52000, description: "Cloud computing and infrastructure" },
                  { name: "devops", count: 48000, description: "DevOps tools and practices" },
                  { name: "design-system", count: 32000, description: "Design systems and UI libraries" }
                ].map((topic) => (
                  <Card key={topic.name} className="hover:bg-accent/50 transition-colors cursor-pointer">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <span className="text-primary">#</span>
                        {topic.name}
                      </CardTitle>
                      <CardDescription>{topic.description}</CardDescription>
                      <div className="text-sm text-muted-foreground pt-2">
                        {topic.count.toLocaleString()} repositories
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

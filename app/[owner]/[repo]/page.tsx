import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Star, GitFork, Eye, GitBranch, Code as Code2, FileText, Clock, User, Tag, GitCommitVertical as GitCommit } from "lucide-react"
import Link from "next/link"

export default function RepositoryPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="container px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <GitBranch className="h-5 w-5 text-muted-foreground" />
                  <h1 className="text-2xl font-bold">
                    <Link href="/react-community" className="text-muted-foreground hover:underline">
                      react-community
                    </Link>
                    <span className="mx-1">/</span>
                    <span>awesome-react-components</span>
                  </h1>
                  <Badge variant="secondary">Public</Badge>
                </div>
                <p className="text-muted-foreground">
                  A curated list of React components and libraries for building amazing user interfaces
                </p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Star className="h-4 w-4 mr-1" />
                  Star
                  <Badge variant="secondary" className="ml-2">
                    45k
                  </Badge>
                </Button>
                <Button variant="outline" size="sm">
                  <GitFork className="h-4 w-4 mr-1" />
                  Fork
                  <Badge variant="secondary" className="ml-2">
                    8.9k
                  </Badge>
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>1.2k watching</span>
              </div>
              <div className="flex items-center gap-1">
                <GitBranch className="h-4 w-4" />
                <span>12 branches</span>
              </div>
              <div className="flex items-center gap-1">
                <Tag className="h-4 w-4" />
                <span>45 tags</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {["react", "components", "ui", "typescript", "frontend"].map((topic) => (
                <Badge key={topic} variant="outline" className="cursor-pointer hover:bg-accent">
                  {topic}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          <div className="grid lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 space-y-4">
              <Card className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <GitBranch className="h-4 w-4 mr-1" />
                      main
                    </Button>
                    <Button variant="ghost" size="sm">
                      <GitBranch className="h-4 w-4 mr-1" />
                      12 branches
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Tag className="h-4 w-4 mr-1" />
                      45 tags
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      Add file
                    </Button>
                    <Button variant="default" size="sm">
                      <Code2 className="h-4 w-4 mr-1" />
                      Code
                    </Button>
                  </div>
                </div>

                <div className="border rounded-lg overflow-hidden">
                  <div className="bg-muted/50 px-4 py-3 border-b">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span className="text-sm font-medium">johnsmith</span>
                        <span className="text-sm text-muted-foreground">
                          Update dependencies and fix build issues
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <GitCommit className="h-4 w-4" />
                        <span>a3f4b2c</span>
                        <span>2 hours ago</span>
                      </div>
                    </div>
                  </div>

                  <div className="divide-y">
                    {[
                      { name: ".github", type: "folder", message: "Add CI workflow", time: "3 days ago" },
                      { name: "src", type: "folder", message: "Refactor components", time: "2 hours ago" },
                      { name: "public", type: "folder", message: "Update assets", time: "1 week ago" },
                      { name: ".gitignore", type: "file", message: "Update gitignore", time: "2 weeks ago" },
                      { name: "package.json", type: "file", message: "Update dependencies", time: "2 hours ago" },
                      { name: "README.md", type: "file", message: "Update documentation", time: "5 days ago" },
                      { name: "tsconfig.json", type: "file", message: "Update TypeScript config", time: "1 week ago" },
                    ].map((file, index) => (
                      <div key={index} className="px-4 py-3 hover:bg-accent/50 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <FileText className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                            <span className="font-medium truncate">{file.name}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="truncate max-w-[300px]">{file.message}</span>
                            <span className="flex-shrink-0 w-24 text-right">{file.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      README.md
                    </h2>
                  </div>
                  <Separator />
                  <div className="prose prose-neutral dark:prose-invert max-w-none">
                    <h1>Awesome React Components</h1>
                    <p>
                      A curated list of React components and libraries for building amazing user interfaces.
                      This collection includes everything from basic UI components to complex data visualization tools.
                    </p>
                    <h2>Features</h2>
                    <ul>
                      <li>Comprehensive collection of React components</li>
                      <li>TypeScript support out of the box</li>
                      <li>Fully accessible components (WCAG 2.1)</li>
                      <li>Extensive documentation and examples</li>
                      <li>Active community and regular updates</li>
                    </ul>
                    <h2>Installation</h2>
                    <pre>
                      <code>npm install awesome-react-components</code>
                    </pre>
                    <h2>Usage</h2>
                    <pre>
                      <code>{`import { Button, Card, Modal } from 'awesome-react-components'

function App() {
  return (
    <Card>
      <Button onClick={() => alert('Hello!')}>
        Click me
      </Button>
    </Card>
  )
}`}</code>
                    </pre>
                    <h2>Contributing</h2>
                    <p>
                      We welcome contributions! Please read our contributing guidelines before submitting a pull request.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-4">
              <Card className="p-4">
                <h3 className="font-semibold mb-3">About</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  A curated list of React components and libraries
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">45,234</span>
                    <span className="text-muted-foreground">stars</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">1,234</span>
                    <span className="text-muted-foreground">watching</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GitFork className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">8,901</span>
                    <span className="text-muted-foreground">forks</span>
                  </div>
                </div>
                <Separator className="my-4" />
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="text-muted-foreground mb-1">Language</div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "#3178c6" }} />
                      <span className="font-medium">TypeScript</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">License</div>
                    <span className="font-medium">MIT</span>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-3">Releases</h3>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-green-500" />
                      <span className="font-medium text-sm">v2.4.0</span>
                      <Badge variant="secondary">Latest</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">Released 2 days ago</p>
                  </div>
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link href="/react-community/awesome-react-components/releases">
                      View all releases
                    </Link>
                  </Button>
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-3">Contributors</h3>
                <div className="flex -space-x-2 mb-3">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div
                      key={i}
                      className="h-8 w-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs"
                    >
                      {i}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">254 contributors</p>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-3">Languages</h3>
                <div className="space-y-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "#3178c6" }} />
                        <span>TypeScript</span>
                      </div>
                      <span className="text-muted-foreground">78.4%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full" style={{ width: "78.4%", backgroundColor: "#3178c6" }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "#f1e05a" }} />
                        <span>JavaScript</span>
                      </div>
                      <span className="text-muted-foreground">15.2%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full" style={{ width: "15.2%", backgroundColor: "#f1e05a" }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "#e34c26" }} />
                        <span>CSS</span>
                      </div>
                      <span className="text-muted-foreground">6.4%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full" style={{ width: "6.4%", backgroundColor: "#e34c26" }} />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

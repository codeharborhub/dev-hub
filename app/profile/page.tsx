import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Link as LinkIcon,
  Building,
  Users,
  Star,
  GitFork,
  GitBranch,
  Calendar,
  Mail,
  Clock,
} from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="container px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1 space-y-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="h-48 w-48 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 mx-auto">
                      <img
                        src="https://github.com/ajay-dhangar.png"
                        alt="Profile Picture"
                        className="h-48 w-48 rounded-full object-cover"
                      />
                    </div>
                    <div className="space-y-2">
                      <h1 className="text-2xl font-bold">Ajay Dhangar</h1>
                      <p className="text-muted-foreground">@ajay-dhangar</p>
                    </div>
                    <p className="text-sm">
                      Software Engineer | OSI Member | Open Source | Problem
                      Solver | OSS at @github | maintainers at @community
                    </p>
                    <Button className="w-full">Edit profile</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Building className="h-4 w-4" />
                    <span>@codeharborhub</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>आर्यावर्त</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <LinkIcon className="h-4 w-4" />
                    <a
                      href="https://codeharborhub.github.io/"
                      className="text-blue-500 hover:underline"
                    >
                      codeharborhub.github.io
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>codeharborhub@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Joined January 2020</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-xl font-bold">234</div>
                      <div className="text-xs text-muted-foreground">
                        Followers
                      </div>
                    </div>
                    <Separator orientation="vertical" className="h-12" />
                    <div className="text-center">
                      <div className="text-xl font-bold">189</div>
                      <div className="text-xs text-muted-foreground">
                        Following
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Organizations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center text-xs font-semibold cursor-pointer hover:bg-accent transition-colors"
                      >
                        O{i}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-3 space-y-6">
              <Tabs defaultValue="repositories" className="space-y-6">
                <TabsList>
                  <TabsTrigger value="repositories">Repositories</TabsTrigger>
                  <TabsTrigger value="starred">Starred</TabsTrigger>
                  <TabsTrigger value="contributions">Contributions</TabsTrigger>
                </TabsList>

                <TabsContent value="repositories" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">
                      Public repositories (24)
                    </h2>
                    <Button variant="outline" size="sm">
                      New repository
                    </Button>
                  </div>

                  {[
                    {
                      name: "awesome-react-components",
                      description:
                        "A comprehensive React component library with TypeScript support",
                      language: "TypeScript",
                      color: "#3178c6",
                      stars: 12500,
                      forks: 2300,
                      updated: "2 hours ago",
                      topics: ["react", "components", "typescript"],
                    },
                    {
                      name: "web-framework",
                      description:
                        "Modern web framework for Node.js with built-in routing",
                      language: "JavaScript",
                      color: "#f1e05a",
                      stars: 8900,
                      forks: 1100,
                      updated: "1 day ago",
                      topics: ["nodejs", "framework", "backend"],
                    },
                    {
                      name: "design-system",
                      description:
                        "Production-ready design system with tokens and guidelines",
                      language: "TypeScript",
                      color: "#3178c6",
                      stars: 6700,
                      forks: 890,
                      updated: "3 days ago",
                      topics: ["design-system", "ui", "tokens"],
                    },
                  ].map((repo, index) => (
                    <Card
                      key={index}
                      className="hover:bg-accent/50 transition-colors"
                    >
                      <CardHeader>
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1 flex-1">
                              <Link
                                href={`/johnsmith/${repo.name}`}
                                className="block"
                              >
                                <CardTitle className="text-xl hover:text-blue-500 cursor-pointer flex items-center gap-2">
                                  <GitBranch className="h-5 w-5 text-muted-foreground" />
                                  {repo.name}
                                </CardTitle>
                              </Link>
                              <p className="text-sm text-muted-foreground">
                                {repo.description}
                              </p>
                            </div>
                            <Button variant="outline" size="sm">
                              <Star className="h-4 w-4 mr-1" />
                              Star
                            </Button>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            {repo.topics.map((topic) => (
                              <Badge
                                key={topic}
                                variant="secondary"
                                className="cursor-pointer hover:bg-secondary/80"
                              >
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
                              <span>Updated {repo.updated}</span>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="starred" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">
                      Starred repositories (156)
                    </h2>
                  </div>

                  {[
                    {
                      name: "neural-networks",
                      owner: "ml-community",
                      description:
                        "Building neural networks from scratch in Python",
                      language: "Python",
                      color: "#3572A5",
                      stars: 32000,
                      forks: 5400,
                    },
                    {
                      name: "cloud-platform",
                      owner: "cloud-tech",
                      description:
                        "Complete platform for cloud-native applications",
                      language: "Go",
                      color: "#00ADD8",
                      stars: 19000,
                      forks: 2100,
                    },
                    {
                      name: "rust-game-engine",
                      owner: "game-devs",
                      description:
                        "High-performance game engine written in Rust",
                      language: "Rust",
                      color: "#dea584",
                      stars: 24000,
                      forks: 2800,
                    },
                  ].map((repo, index) => (
                    <Card
                      key={index}
                      className="hover:bg-accent/50 transition-colors cursor-pointer"
                    >
                      <CardHeader>
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1 flex-1">
                              <Link
                                href={`/${repo.owner}/${repo.name}`}
                                className="block"
                              >
                                <CardTitle className="text-xl hover:text-blue-500 flex items-center gap-2">
                                  <GitBranch className="h-5 w-5 text-muted-foreground" />
                                  <span className="text-muted-foreground">
                                    {repo.owner}
                                  </span>
                                  <span>/</span>
                                  <span>{repo.name}</span>
                                </CardTitle>
                              </Link>
                              <p className="text-sm text-muted-foreground">
                                {repo.description}
                              </p>
                            </div>
                            <Button variant="default" size="sm">
                              <Star className="h-4 w-4 mr-1 fill-current" />
                              Starred
                            </Button>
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
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="contributions" className="space-y-4">
                  <div className="space-y-4">
                    <h2 className="text-xl font-semibold">
                      Contribution activity
                    </h2>
                    <Card className="p-4">
                      {/* ✅ Fixed: replaced invalid grid-cols-52 */}
                      <div
                        className="grid gap-1"
                        style={{
                          gridTemplateColumns: "repeat(52, minmax(0, 1fr))",
                        }}
                      >
                        {Array.from({ length: 365 }, (_, i) => {
                          const intensity = Math.random();
                          return (
                            <div
                              key={i}
                              className="h-3 w-3 rounded-sm cursor-pointer hover:ring-2 hover:ring-blue-500"
                              style={{
                                backgroundColor:
                                  intensity > 0.7
                                    ? "rgb(34, 197, 94)"
                                    : intensity > 0.5
                                    ? "rgb(74, 222, 128)"
                                    : intensity > 0.3
                                    ? "rgb(134, 239, 172)"
                                    : intensity > 0.1
                                    ? "rgb(187, 247, 208)"
                                    : "rgb(243, 244, 246)",
                              }}
                              title={`${Math.floor(
                                intensity * 10
                              )} contributions`}
                            />
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
                        <span>Less</span>
                        <div className="flex items-center gap-1">
                          <div className="h-3 w-3 rounded-sm bg-gray-200" />
                          <div className="h-3 w-3 rounded-sm bg-green-200" />
                          <div className="h-3 w-3 rounded-sm bg-green-400" />
                          <div className="h-3 w-3 rounded-sm bg-green-500" />
                          <div className="h-3 w-3 rounded-sm bg-green-600" />
                        </div>
                        <span>More</span>
                      </div>
                    </Card>

                    <div className="space-y-3">
                      <h3 className="font-semibold">Recent contributions</h3>
                      {[
                        {
                          type: "Created pull request",
                          repo: "awesome-react/components",
                          title: "Add DatePicker component",
                          time: "2 hours ago",
                        },
                        {
                          type: "Opened issue",
                          repo: "web-framework/core",
                          title: "Memory leak in router",
                          time: "1 day ago",
                        },
                        {
                          type: "Merged pull request",
                          repo: "design-system/tokens",
                          title: "Update color palette",
                          time: "3 days ago",
                        },
                      ].map((contribution, index) => (
                        <Card
                          key={index}
                          className="p-4 hover:bg-accent/50 transition-colors cursor-pointer"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">
                                {contribution.type}
                              </span>
                              <span className="text-sm text-muted-foreground">
                                in
                              </span>
                              <span className="text-sm text-blue-500 hover:underline">
                                {contribution.repo}
                              </span>
                            </div>
                            <p className="text-sm">{contribution.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {contribution.time}
                            </p>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

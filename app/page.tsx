import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GitBranch, Star, GitFork, Code as Code2, Users, Shield, Zap } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <section className="container px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
                Build together, ship faster
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The complete platform for building, deploying, and scaling applications.
                Collaborate with millions of developers worldwide.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/signup">
                  Get started for free
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/explore">
                  Explore repositories
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="border-y bg-muted/50 py-16">
          <div className="container px-4">
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold">100M+</div>
                <div className="text-muted-foreground">Developers</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold">330M+</div>
                <div className="text-muted-foreground">Repositories</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold">4M+</div>
                <div className="text-muted-foreground">Organizations</div>
              </div>
            </div>
          </div>
        </section>

        <section className="container px-4 py-24">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">
                Everything you need to build
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Powerful features that help you collaborate and ship code faster
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <GitBranch className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>Version Control</CardTitle>
                  <CardDescription>
                    Git-based version control with branches, commits, and powerful merge tools
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Code2 className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>Code Review</CardTitle>
                  <CardDescription>
                    Pull requests with inline comments, suggestions, and approval workflows
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Shield className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>Security</CardTitle>
                  <CardDescription>
                    Advanced security features including dependency scanning and secret detection
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Users className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>Team Management</CardTitle>
                  <CardDescription>
                    Organizations, teams, and granular access controls for your projects
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Zap className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>Automation</CardTitle>
                  <CardDescription>
                    CI/CD pipelines, webhooks, and integrations with your favorite tools
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Star className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>Community</CardTitle>
                  <CardDescription>
                    Discover trending projects, follow developers, and contribute to open source
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        <section className="container px-4 py-24">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">
                Trending repositories
              </h2>
              <p className="text-lg text-muted-foreground">
                Explore what the community is most excited about today
              </p>
            </div>

            <div className="grid gap-4">
              {[
                {
                  name: "react-ui-kit",
                  owner: "acme-corp",
                  description: "A comprehensive React UI component library with TypeScript support",
                  stars: 12500,
                  forks: 2300,
                  language: "TypeScript",
                  color: "#3178c6"
                },
                {
                  name: "ml-toolkit",
                  owner: "ai-labs",
                  description: "Modern machine learning toolkit for Python with GPU acceleration",
                  stars: 8900,
                  forks: 1100,
                  language: "Python",
                  color: "#3572A5"
                },
                {
                  name: "design-system",
                  owner: "design-co",
                  description: "Production-ready design system with components, tokens, and guidelines",
                  stars: 6700,
                  forks: 890,
                  language: "JavaScript",
                  color: "#f1e05a"
                }
              ].map((repo, index) => (
                <Card key={index} className="hover:bg-accent/50 transition-colors cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <GitBranch className="h-4 w-4 text-muted-foreground" />
                          <CardTitle className="text-xl">
                            <span className="text-muted-foreground">{repo.owner}</span>
                            <span className="mx-1">/</span>
                            <span>{repo.name}</span>
                          </CardTitle>
                        </div>
                        <CardDescription className="text-base">
                          {repo.description}
                        </CardDescription>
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
                      <Button variant="outline" size="sm">
                        <Star className="h-4 w-4 mr-1" />
                        Star
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button variant="outline" asChild>
                <Link href="/explore">
                  Explore more repositories
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="border-t bg-muted/50 py-16">
          <div className="container px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl font-bold">
                Ready to get started?
              </h2>
              <p className="text-lg text-muted-foreground">
                Join millions of developers building the future
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/signup">
                    Sign up for free
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/pricing">
                    View pricing
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12">
        <div className="container px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-bold">
                <Code2 className="h-5 w-5" />
                <span>DevHub</span>
              </div>
              <p className="text-sm text-muted-foreground">
                The home for all developers
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/features" className="hover:text-foreground">Features</Link></li>
                <li><Link href="/security" className="hover:text-foreground">Security</Link></li>
                <li><Link href="/enterprise" className="hover:text-foreground">Enterprise</Link></li>
                <li><Link href="/pricing" className="hover:text-foreground">Pricing</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/docs" className="hover:text-foreground">Documentation</Link></li>
                <li><Link href="/api" className="hover:text-foreground">API</Link></li>
                <li><Link href="/status" className="hover:text-foreground">Status</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-foreground">About</Link></li>
                <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
                <li><Link href="/careers" className="hover:text-foreground">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2025 DevHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, ShieldCheck, Zap, Layers, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-accent/30">
      {/* Navigation */}
      <nav className="border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-headline font-bold text-xl shadow-lg shadow-primary/20">
              S
            </div>
            <span className="font-headline font-bold text-2xl tracking-tighter text-primary">SkillStack</span>
          </div>
          <div className="flex gap-4">
            <Link href="/user">
              <Button variant="ghost" className="font-medium">User Login</Button>
            </Link>
            <Link href="/admin">
              <Button className="bg-primary hover:bg-primary/90 font-medium px-6 shadow-md">Admin Portal</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="py-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Zap className="w-4 h-4" />
              Empowering Tech Professionals
            </div>
            <h1 className="text-6xl md:text-7xl font-headline font-bold text-slate-900 mb-8 tracking-tight max-w-4xl mx-auto leading-[1.1]">
              Master Your Tech Stack with <span className="text-primary italic">Precision</span>.
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
              The ultimate platform for curated learning paths, expert-led blogs, and topic-wise tracks to accelerate your technical career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/user">
                <Button size="lg" className="h-14 px-10 text-lg bg-primary hover:bg-primary/90 font-headline font-semibold shadow-xl shadow-primary/20 group">
                  Explore Tracks <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/admin">
                <Button size="lg" variant="outline" className="h-14 px-10 text-lg border-2 font-headline font-semibold hover:bg-muted">
                  Content Management
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-20 bg-white/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-none shadow-sm bg-background/50 backdrop-blur-sm p-6">
                <CardContent className="p-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="font-headline font-bold text-xl mb-3">Topic-wise tracks</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Organized question sets grouped by topic and pattern to streamline your learning experience.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm bg-background/50 backdrop-blur-sm p-6">
                <CardContent className="p-0">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-6">
                    <Globe className="w-6 h-6" />
                  </div>
                  <h3 className="font-headline font-bold text-xl mb-3">Expert Resources</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Access high-quality blogs, technical notes, and media curated by industry administrators.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm bg-background/50 backdrop-blur-sm p-6">
                <CardContent className="p-0">
                  <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center text-green-600 mb-6">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-headline font-bold text-xl mb-3">Persistent Progress</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Track your growth effortlessly. Your solved questions are saved securely even if you close the app.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t bg-card">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-60">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-primary-foreground font-headline font-bold text-xs">
              S
            </div>
            <span className="font-headline font-bold tracking-tight">SkillStack</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 SkillStack. Built for the modern developer.
          </p>
          <div className="flex gap-6 text-sm font-medium text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="hover:text-primary transition-colors">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

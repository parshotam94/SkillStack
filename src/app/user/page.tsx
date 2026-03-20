"use client";

import { useSkillStackStore } from "@/hooks/use-skillstack-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, BookOpen, FileText, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UserFeed() {
  const { blogs, notes, solvedQuestions, questions } = useSkillStackStore();

  const progress = questions.length > 0 ? (solvedQuestions.length / questions.length) * 100 : 0;

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold tracking-tight text-slate-900">Welcome back, Learner!</h1>
          <p className="text-muted-foreground mt-2 text-lg">Pick up where you left off and sharpen your skills.</p>
        </div>
        <Card className="border-none shadow-lg bg-primary text-primary-foreground min-w-[280px]">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold uppercase tracking-widest opacity-80">Overall Progress</span>
              <span className="text-xl font-headline font-bold">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2 mb-2">
              <div className="bg-accent h-full rounded-full transition-all duration-1000" style={{ width: `${progress}%` }} />
            </div>
            <p className="text-[10px] opacity-70 italic text-right">{solvedQuestions.length} of {questions.length} questions solved</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-headline font-bold flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary" />
                Latest Expert Blogs
              </h2>
              <Button variant="link" className="text-accent font-bold">View all</Button>
            </div>
            <div className="grid gap-6">
              {blogs.map((blog) => (
                <Card key={blog.id} className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden bg-card">
                  <div className="flex flex-col sm:flex-row">
                    {blog.imageUrl && (
                      <div className="sm:w-52 h-40 sm:h-auto overflow-hidden shrink-0">
                        <img 
                          src={blog.imageUrl} 
                          alt={blog.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-none font-semibold">Technical</Badge>
                        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(blog.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="text-xl font-headline font-bold text-slate-800 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed mb-4">
                        {blog.content}
                      </p>
                      <Button variant="ghost" className="p-0 h-auto font-bold text-accent hover:bg-transparent group/btn">
                        Read full article <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar content */}
        <div className="space-y-8">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-headline font-bold flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent" />
                Quick Notes
              </h2>
            </div>
            <div className="space-y-4">
              {notes.map((note) => (
                <Card key={note.id} className="border-none shadow-sm bg-accent/5 hover:bg-accent/10 transition-colors border-l-4 border-accent">
                  <CardContent className="p-5">
                    <h4 className="font-bold text-slate-800 mb-2">{note.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed italic line-clamp-4">
                      "{note.content}"
                    </p>
                    <div className="mt-4 pt-4 border-t border-accent/10 text-[10px] uppercase font-bold tracking-widest text-accent/60">
                      Shared on {new Date(note.createdAt).toLocaleDateString()}
                    </div>
                  </CardContent>
                </Card>
              ))}
              {notes.length === 0 && (
                <div className="text-center py-8 text-muted-foreground text-sm italic">
                  No notes available yet.
                </div>
              )}
            </div>
          </section>

          <Card className="border-none shadow-sm bg-slate-900 text-white p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
            <h3 className="font-headline font-bold text-xl mb-4 relative z-10">Want to track your progress?</h3>
            <p className="text-slate-400 text-sm mb-6 relative z-10 leading-relaxed">
              Start solving curated questions and build your skill portfolio today.
            </p>
            <Button className="w-full bg-accent hover:bg-accent/90 text-white font-headline font-bold shadow-lg shadow-accent/20 relative z-10">
              Go to Questions
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}

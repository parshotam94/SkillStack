
"use client";

import { useSkillStackStore } from "@/hooks/use-skillstack-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Trophy, 
  Target, 
  TrendingUp, 
  BookOpen, 
  FileText, 
  CheckCircle2,
  BarChart,
  Activity,
  ArrowRight,
  Clock,
  ExternalLink
} from "lucide-react";
import { 
  Bar, 
  BarChart as ReBarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip,
  Cell
} from "recharts";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

export default function UnifiedDashboard() {
  const { blogs, notes, solvedQuestions, questions, isLoaded } = useSkillStackStore();

  const stats = useMemo(() => {
    const total = questions.length;
    const solved = solvedQuestions.length;
    const progress = total > 0 ? (solved / total) * 100 : 0;
    
    // Group progress by chapter for analysis
    const topics = Array.from(new Set(questions.map(q => q.topic))).sort((a, b) => 
      a.localeCompare(b, undefined, { numeric: true })
    ).slice(0, 10); // Show top 10 for chart

    const chartData = topics.map(topic => {
      const topicQuestions = questions.filter(q => q.topic === topic);
      const topicSolved = topicQuestions.filter(q => solvedQuestions.includes(q.id)).length;
      return {
        name: topic.replace(/^\d+\.\s*/, "").slice(0, 15),
        solved: topicSolved,
        total: topicQuestions.length,
        percentage: topicQuestions.length > 0 ? Math.round((topicSolved / topicQuestions.length) * 100) : 0
      };
    });

    return { total, solved, progress, chartData };
  }, [questions, solvedQuestions]);

  // Sort notes in LIFO manner (Last In, First Out)
  const lifoNotes = useMemo(() => {
    return [...notes].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [notes]);

  if (!isLoaded) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold tracking-tight text-slate-900">Performance Hub</h1>
          <p className="text-muted-foreground mt-2 text-lg">Analyze your learning trajectory and master your craft.</p>
        </div>
        <div className="flex gap-4">
          <Badge variant="outline" className="px-4 py-1.5 h-10 border-primary/20 text-primary font-bold bg-primary/5">
            {stats.solved} / {stats.total} Problems Solved
          </Badge>
        </div>
      </div>

      {/* Performance Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-primary text-primary-foreground overflow-hidden relative">
          <div className="absolute top-0 right-0 p-2 opacity-10">
            <Trophy className="w-16 h-16" />
          </div>
          <CardHeader className="pb-2">
            <CardDescription className="text-primary-foreground/70 font-bold uppercase tracking-widest text-[10px]">Overall Mastery</CardDescription>
            <CardTitle className="text-4xl font-headline">{Math.round(stats.progress)}%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full bg-white/20 h-1.5 rounded-full mt-2">
              <div className="bg-accent h-full rounded-full" style={{ width: `${stats.progress}%` }} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-2">
            <TrendingUp className="w-5 h-5 text-emerald-500 mb-2" />
            <CardDescription className="font-bold uppercase tracking-widest text-[10px]">Success Trend</CardDescription>
            <CardTitle className="text-3xl font-headline">{solvedQuestions.length}</CardTitle>
          </CardHeader>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-2">
            <BookOpen className="w-5 h-5 text-blue-500 mb-2" />
            <CardDescription className="font-bold uppercase tracking-widest text-[10px]">Expert Articles</CardDescription>
            <CardTitle className="text-3xl font-headline">{blogs.length}</CardTitle>
          </CardHeader>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-2">
            <FileText className="w-5 h-5 text-accent mb-2" />
            <CardDescription className="font-bold uppercase tracking-widest text-[10px]">Technical Notes</CardDescription>
            <CardTitle className="text-3xl font-headline">{notes.length}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Performance Chart - Primary */}
        <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden h-fit">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-headline flex items-center gap-2">
                  <BarChart className="w-5 h-5 text-primary" />
                  Topic Mastery Analysis
                </CardTitle>
                <CardDescription>Performance percentage across active chapters</CardDescription>
              </div>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none">Visual Analytics</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-8">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ReBarChart data={stats.chartData}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }}
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: '#f1f5f9' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl border-none text-xs">
                            <p className="font-bold mb-1">{payload[0].payload.name}</p>
                            <p className="text-slate-400">Mastery: <span className="text-white">{payload[0].value}%</span></p>
                            <p className="text-slate-400">Progress: <span className="text-white">{payload[0].payload.solved}/{payload[0].payload.total}</span></p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="percentage" radius={[6, 6, 0, 0]}>
                    {stats.chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.percentage === 100 ? '#10b981' : '#3b82f6'} />
                    ))}
                  </Bar>
                </ReBarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar Actions & Continuity */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-slate-900 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
             <CardContent className="p-6 relative z-10">
               <h3 className="font-headline font-bold text-lg mb-2">Continue Journey</h3>
               <p className="text-slate-400 text-xs mb-4">You have {stats.total - stats.solved} problems left in your curriculum.</p>
               <Link href="/dashboard/sheet">
                <Button className="w-full bg-primary hover:bg-primary/90 font-bold h-10 text-xs gap-2">
                  Open DSA Sheet <ArrowRight className="w-3 h-3" />
                </Button>
               </Link>
             </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-sm font-headline flex items-center justify-between">
                Quick Actions
                <Activity className="w-4 h-4 text-accent" />
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="grid grid-cols-1 divide-y">
                <Link href="/dashboard/questions" className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                  <span className="text-sm font-medium">Design Questions</span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground" />
                </Link>
                <Link href="/dashboard/blogs" className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                  <span className="text-sm font-medium">Manage Articles</span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Technical Notes - LIFO Manner */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
              <FileText className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-headline font-bold text-slate-900">Technical Knowledge Base</h2>
          </div>
          <Link href="/dashboard/notes">
            <Button variant="outline" size="sm" className="font-bold gap-2">
              Manage All Notes <ArrowRight className="w-3 h-3" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lifoNotes.length > 0 ? (
            lifoNotes.slice(0, 6).map((note) => (
              <Card key={note.id} className="border-none shadow-sm hover:shadow-md transition-all group bg-white border-l-4 border-accent">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-slate-800 line-clamp-1 group-hover:text-accent transition-colors">{note.title}</h3>
                      <div className="flex items-center gap-1.5 mt-1 text-[10px] text-muted-foreground font-black uppercase tracking-widest">
                        <Clock className="w-3 h-3" />
                        {new Date(note.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-50/80 rounded-lg p-4 text-sm text-slate-600 leading-relaxed italic border-l-2 border-accent/20 line-clamp-4">
                    "{note.content}"
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full py-20 bg-slate-50 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-muted-foreground">
              <FileText className="w-12 h-12 opacity-20 mb-4" />
              <p className="font-medium italic">Your knowledge base is currently empty.</p>
              <Link href="/dashboard/notes" className="mt-4">
                <Button variant="link" className="text-accent font-bold">Add your first note</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Latest Blogs Section */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <BookOpen className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-headline font-bold text-slate-900">Latest Expert Articles</h2>
        </div>
        
        <div className="grid gap-4">
          {blogs.slice(0, 2).map((blog) => (
            <Link key={blog.id} href="/dashboard/blogs">
              <Card className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
                <div className="flex flex-col sm:flex-row">
                  {blog.imageUrl && (
                    <div className="sm:w-48 h-32 sm:h-auto overflow-hidden shrink-0">
                      <img 
                        src={blog.imageUrl} 
                        alt={blog.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-6 flex flex-col justify-center">
                    <h3 className="text-lg font-bold text-slate-800 group-hover:text-primary transition-colors line-clamp-1">{blog.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{blog.content}</p>
                    <div className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary/60">
                      Published {new Date(blog.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

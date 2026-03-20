
"use client";

import { useSkillStackStore } from "@/hooks/use-skillstack-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Target, 
  TrendingUp, 
  BookOpen, 
  FileText, 
  CheckCircle2,
  BarChart,
  Activity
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

  if (!isLoaded) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold tracking-tight text-slate-900">Performance Hub</h1>
          <p className="text-muted-foreground mt-2 text-lg">Analyze your learning trajectory and manage curriculum.</p>
        </div>
        <div className="flex gap-4">
          <Badge variant="outline" className="px-4 py-1.5 h-10 border-primary/20 text-primary font-bold bg-primary/5">
            {stats.solved} / {stats.total} Problems Solved
          </Badge>
        </div>
      </div>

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
            <CardDescription className="font-bold uppercase tracking-widest text-[10px]">Recent Solved</CardDescription>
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
            <CardDescription className="font-bold uppercase tracking-widest text-[10px]">Quick Notes</CardDescription>
            <CardTitle className="text-3xl font-headline">{notes.length}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Performance Chart */}
        <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-headline flex items-center gap-2">
                  <BarChart className="w-5 h-5 text-primary" />
                  Topic Mastery Analysis
                </CardTitle>
                <CardDescription>Performance percentage across first 10 chapters</CardDescription>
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
                            <p className="text-slate-400">Solved: <span className="text-white">{payload[0].value}%</span></p>
                            <p className="text-slate-400">Count: <span className="text-white">{payload[0].payload.solved}/{payload[0].payload.total}</span></p>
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

        {/* Recent Activity / Updates */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <Activity className="w-5 h-5 text-accent" />
                Latest Content
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {blogs.slice(0, 2).map((blog) => (
                <div key={blog.id} className="flex gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200 group">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold line-clamp-1 group-hover:text-primary transition-colors">{blog.title}</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Blog • {new Date(blog.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
              {notes.slice(0, 2).map((note) => (
                <div key={note.id} className="flex gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200 group">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold line-clamp-1 group-hover:text-accent transition-colors">{note.title}</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Note • {new Date(note.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-slate-900 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
             <CardContent className="p-6 relative z-10">
               <h3 className="font-headline font-bold text-lg mb-2">Continue Learning</h3>
               <p className="text-slate-400 text-xs mb-4">You have {stats.total - stats.solved} problems left to master the complete sheet.</p>
               <Link href="/dashboard/sheet">
                <Button className="w-full bg-primary hover:bg-primary/90 font-bold h-10 text-xs">Open DSA Sheet</Button>
               </Link>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

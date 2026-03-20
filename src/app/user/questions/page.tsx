"use client";

import { useSkillStackStore } from "@/hooks/use-skillstack-store";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Search, ExternalLink, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";

export default function UserQuestions() {
  const { questions, solvedQuestions, toggleSolved, isLoaded } = useSkillStackStore();
  const [search, setSearch] = useState("");
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  const topics = useMemo(() => {
    const t = new Set(questions.map(q => q.topic));
    return Array.from(t).sort();
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      const matchesSearch = q.text.toLowerCase().includes(search.toLowerCase()) || 
                           q.topic.toLowerCase().includes(search.toLowerCase());
      const matchesTopic = activeTopic ? q.topic === activeTopic : true;
      return matchesSearch && matchesTopic;
    });
  }, [questions, search, activeTopic]);

  if (!isLoaded) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight text-slate-900">Curated Learning Tracks</h1>
          <p className="text-muted-foreground mt-1">Master coding patterns step-by-step through our structured curriculum.</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-xl border shadow-sm px-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Solved</span>
            <span className="font-headline font-bold text-xl text-primary">{solvedQuestions.length} / {questions.length}</span>
          </div>
          <div className="w-px h-8 bg-border mx-2" />
          <CheckCircle2 className="w-8 h-8 text-accent opacity-20" />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
            placeholder="Search problems or patterns (e.g. 'Warmup', 'Two Pointers')..." 
            className="pl-10 h-12 bg-white/50 backdrop-blur-sm shadow-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide max-w-md">
          <Badge 
            variant={activeTopic === null ? "default" : "outline"} 
            className={cn("cursor-pointer px-4 h-12 rounded-lg text-sm font-semibold whitespace-nowrap", activeTopic === null ? "bg-primary" : "bg-white")}
            onClick={() => setActiveTopic(null)}
          >
            All Tracks
          </Badge>
          {topics.map(t => (
            <Badge 
              key={t}
              variant={activeTopic === t ? "default" : "outline"} 
              className={cn("cursor-pointer px-4 h-12 rounded-lg text-sm whitespace-nowrap font-semibold", activeTopic === t ? "bg-primary" : "bg-white")}
              onClick={() => setActiveTopic(t)}
            >
              {t}
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid gap-4">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-20 bg-muted/20 rounded-2xl border-2 border-dashed">
            <p className="text-muted-foreground font-medium text-lg">No questions found matching your criteria.</p>
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isSolved = solvedQuestions.includes(q.id);
            return (
              <Card 
                key={q.id} 
                className={cn(
                  "border-none shadow-sm transition-all duration-300 group hover:shadow-md",
                  isSolved ? "bg-accent/5 ring-1 ring-accent/20" : "bg-card"
                )}
              >
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="pt-1">
                    <Checkbox 
                      id={q.id} 
                      checked={isSolved} 
                      onCheckedChange={() => toggleSolved(q.id)}
                      className="w-6 h-6 rounded-md data-[state=checked]:bg-accent data-[state=checked]:border-accent transition-colors"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-bold px-3">{q.topic}</Badge>
                      {q.pattern && <Badge variant="secondary" className="font-medium bg-muted text-muted-foreground border-none px-3">{q.pattern}</Badge>}
                      {isSolved && (
                        <span className="text-[10px] uppercase font-black tracking-widest text-accent flex items-center gap-1 animate-in zoom-in duration-300">
                          <CheckCircle2 className="w-3 h-3" /> Solved
                        </span>
                      )}
                    </div>
                    <h3 className={cn(
                      "text-lg font-bold leading-snug transition-all",
                      isSolved ? "text-slate-400 line-through decoration-slate-300" : "text-slate-800"
                    )}>
                      {q.text}
                    </h3>
                    <div className="mt-4 flex items-center gap-4">
                      {q.link ? (
                        <a 
                          href={q.link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-accent transition-colors group/link"
                        >
                          External Practice <ExternalLink className="w-3 h-3 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground italic">Resource coming soon</span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}

"use client";

import { useSkillStackStore, Question } from "@/hooks/use-skillstack-store";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Search, ExternalLink, CheckCircle2, ListChecks, Trophy, BarChart3, StickyNote, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function DSASheet() {
  const { questions, solvedQuestions, toggleSolved, problemNotes, setProblemNote, isLoaded } = useSkillStackStore();
  const [search, setSearch] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [tempNote, setTempNote] = useState("");

  const topics = useMemo(() => {
    const t = new Set(questions.map(q => q.topic));
    return Array.from(t).sort((a, b) => {
      return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
    });
  }, [questions]);

  const statsByTopic = useMemo(() => {
    return topics.reduce((acc, topic) => {
      const topicQuestions = questions.filter(q => q.topic === topic);
      const solvedCount = topicQuestions.filter(q => solvedQuestions.includes(q.id)).length;
      acc[topic] = { total: topicQuestions.length, solved: solvedCount };
      return acc;
    }, {} as Record<string, { total: number; solved: number }>);
  }, [topics, questions, solvedQuestions]);

  const filteredTopics = useMemo(() => {
    if (!search) return topics;
    return topics.filter(topic => {
      const topicQuestions = questions.filter(q => q.topic === topic);
      return topic.toLowerCase().includes(search.toLowerCase()) || 
             topicQuestions.some(q => q.text.toLowerCase().includes(search.toLowerCase()));
    });
  }, [topics, questions, search]);

  const handleOpenNote = (q: Question) => {
    const existing = problemNotes.find(n => n.questionId === q.id);
    setSelectedQuestion(q);
    setTempNote(existing ? existing.content : "");
  };

  const handleSaveNote = () => {
    if (selectedQuestion) {
      setProblemNote(selectedQuestion.id, tempNote);
      setSelectedQuestion(null);
    }
  };

  if (!isLoaded) return null;

  const totalProgress = questions.length > 0 ? (solvedQuestions.length / questions.length) * 100 : 0;

  const getDifficultyColor = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes("(easy)")) return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
    if (lower.includes("(medium)")) return "text-amber-500 bg-amber-500/10 border-amber-500/20";
    if (lower.includes("(hard)")) return "text-rose-500 bg-rose-500/10 border-rose-500/20";
    return "text-slate-500 bg-slate-500/10 border-slate-500/20";
  };

  const cleanQuestionText = (text: string) => {
    return text.replace(/\((easy|medium|hard)\)/gi, "").trim();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-headline font-bold tracking-tight">Master DSA Sheet</h1>
            <p className="text-slate-400 max-w-md">Your personalized roadmap to mastering Data Structures and Algorithms with embedded study notes.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 min-w-[300px] border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <span className="font-bold">Overall Progress</span>
              </div>
              <span className="text-2xl font-black text-primary-foreground">{Math.round(totalProgress)}%</span>
            </div>
            <Progress value={totalProgress} className="h-2 bg-white/20" />
            <div className="mt-4 flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
              <span>{solvedQuestions.length} Solved</span>
              <span>{questions.length} Total</span>
            </div>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md py-4 border-b">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              placeholder="Search problems, topics or patterns..." 
              className="pl-10 h-12 bg-white shadow-sm border-none ring-1 ring-slate-200 focus-visible:ring-primary"
            />
          </div>
          <div className="flex gap-3">
             <Card className="flex items-center gap-3 px-6 h-12 border-none shadow-sm bg-white">
                <BarChart3 className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold">{topics.length} Chapters</span>
              </Card>
              <Card className="flex items-center gap-3 px-6 h-12 border-none shadow-sm bg-white">
                <ListChecks className="w-4 h-4 text-emerald-500" />
                <span className="text-sm font-bold">{solvedQuestions.length} Completed</span>
              </Card>
          </div>
        </div>
      </div>

      <Accordion type="multiple" className="space-y-4">
        {filteredTopics.map((topic, index) => {
          const stats = statsByTopic[topic];
          const topicQuestions = questions.filter(q => q.topic === topic && 
            (search ? (q.text.toLowerCase().includes(search.toLowerCase()) || topic.toLowerCase().includes(search.toLowerCase())) : true)
          );
          const isFullySolved = stats.solved === stats.total && stats.total > 0;

          return (
            <AccordionItem 
              key={topic} 
              value={topic} 
              className="border-none bg-card rounded-2xl overflow-hidden shadow-sm transition-all hover:shadow-md"
            >
              <AccordionTrigger className="px-6 h-20 hover:no-underline group data-[state=open]:bg-slate-50 transition-colors">
                <div className="flex flex-1 items-center justify-between text-left pr-4">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shadow-sm transition-all",
                      isFullySolved ? "bg-emerald-500 text-white" : "bg-primary/10 text-primary"
                    )}>
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-headline font-bold text-slate-900 group-hover:text-primary transition-colors">{topic}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{stats.total} Problems</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="hidden sm:flex flex-col items-end gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Completion</span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 bg-slate-200 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className={cn("h-full transition-all duration-500", isFullySolved ? "bg-emerald-500" : "bg-primary")} 
                            style={{ width: `${(stats.solved / stats.total) * 100}%` }} 
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-700">{stats.solved}/{stats.total}</span>
                      </div>
                    </div>
                    {isFullySolved && <CheckCircle2 className="w-6 h-6 text-emerald-500 animate-in zoom-in duration-300" />}
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-0 pt-0 border-t">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50/50 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b">
                      <tr>
                        <th className="px-8 py-4 text-left w-20">Status</th>
                        <th className="px-8 py-4 text-left">Problem Title</th>
                        <th className="px-8 py-4 text-left w-36">Difficulty</th>
                        <th className="px-8 py-4 text-left w-48">Pattern</th>
                        <th className="px-8 py-4 text-right w-36">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {topicQuestions.map((q) => {
                        const isSolved = solvedQuestions.includes(q.id);
                        const hasNote = problemNotes.some(n => n.questionId === q.id);
                        return (
                          <tr 
                            key={q.id} 
                            className={cn(
                              "group transition-all",
                              isSolved ? "bg-emerald-50/20" : "hover:bg-slate-50"
                            )}
                          >
                            <td className="px-8 py-5">
                              <Checkbox 
                                checked={isSolved} 
                                onCheckedChange={() => toggleSolved(q.id)}
                                className="w-5 h-5 rounded-md data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500 shadow-sm"
                              />
                            </td>
                            <td className="px-8 py-5">
                              <div className="flex items-center gap-2">
                                <span className={cn(
                                  "font-bold text-base transition-all",
                                  isSolved ? "text-slate-400 line-through decoration-slate-300 decoration-2" : "text-slate-800"
                                )}>
                                  {cleanQuestionText(q.text)}
                                </span>
                                {hasNote && (
                                  <Badge className="bg-accent/10 text-accent border-none text-[8px] h-4 font-black px-1.5 uppercase tracking-tighter">
                                    Saved Note
                                  </Badge>
                                )}
                              </div>
                            </td>
                            <td className="px-8 py-5">
                              <Badge variant="outline" className={cn("font-bold capitalize px-3 h-7", getDifficultyColor(q.text))}>
                                {q.text.toLowerCase().match(/\((easy|medium|hard)\)/)?.[1] || "—"}
                              </Badge>
                            </td>
                            <td className="px-8 py-5">
                              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full border">
                                {q.pattern || topic.replace(/^\d+\.\s*/, "")}
                              </span>
                            </td>
                            <td className="px-8 py-5 text-right flex items-center justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleOpenNote(q)}
                                className={cn(
                                  "w-10 h-10 rounded-xl transition-all shadow-sm",
                                  hasNote ? "bg-accent text-white" : "bg-accent/5 text-accent hover:bg-accent/20"
                                )}
                              >
                                <StickyNote className="w-4 h-4" />
                              </Button>
                              {q.link ? (
                                <a 
                                  href={q.link} 
                                  target="_blank" 
                                  rel="noopener noreferrer" 
                                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/5 text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                </a>
                              ) : (
                                <span className="text-[10px] italic text-muted-foreground font-medium px-4">TBD</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      {/* Note Editor Dialog */}
      <Dialog open={!!selectedQuestion} onOpenChange={(open) => !open && setSelectedQuestion(null)}>
        <DialogContent className="sm:max-w-[500px] border-none shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-headline font-bold flex items-center gap-2">
              <StickyNote className="w-6 h-6 text-accent" />
              Problem Notes
            </DialogTitle>
            <DialogDescription className="text-slate-500 font-medium">
              Save key insights for: <span className="text-slate-900 font-bold">{selectedQuestion ? cleanQuestionText(selectedQuestion.text) : ""}</span>
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Textarea
              value={tempNote}
              onChange={(e) => setTempNote(e.target.value)}
              placeholder="Edge cases, time complexity, or tricky steps..."
              className="min-h-[200px] leading-relaxed font-mono text-sm bg-slate-50 border-slate-200"
            />
          </div>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setSelectedQuestion(null)} className="font-bold">Cancel</Button>
            <Button onClick={handleSaveNote} className="bg-accent hover:bg-accent/90 font-bold px-8">Save Insights</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
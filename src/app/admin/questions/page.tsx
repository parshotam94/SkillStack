"use client";

import { useState } from "react";
import { useSkillStackStore } from "@/hooks/use-skillstack-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Database, Plus, Trash2, Sparkles, Link as LinkIcon, RefreshCw, MessageSquare } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { adminGenerateQuestionsFromTopic } from "@/ai/flows/generate-questions-from-topic";
import { refineQuestion } from "@/ai/flows/refine-question";
import { Badge } from "@/components/ui/badge";

export default function AdminQuestions() {
  const { questions, addQuestion, deleteQuestion } = useSkillStackStore();
  const [isAdding, setIsAdding] = useState(false);
  const [topic, setTopic] = useState("");
  const [pattern, setPattern] = useState("");
  const [text, setText] = useState("");
  const [link, setLink] = useState("");
  
  const [aiTopic, setAiTopic] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const handleAddQuestion = () => {
    if (!topic || !text) {
      toast({ title: "Error", description: "Topic and Question text are required.", variant: "destructive" });
      return;
    }
    addQuestion({ topic, pattern, text, link });
    setTopic("");
    setPattern("");
    setText("");
    setLink("");
    setIsAdding(false);
    toast({ title: "Success", description: "Question added to curriculum." });
  };

  const handleAiGenerate = async () => {
    if (!aiTopic) {
      toast({ title: "Topic Required", description: "Enter a topic for the AI to generate questions.", variant: "destructive" });
      return;
    }
    setIsAiLoading(true);
    try {
      const result = await adminGenerateQuestionsFromTopic({ topicName: aiTopic });
      setAiSuggestions(result.questions);
      toast({ title: "Success", description: `Generated ${result.questions.length} questions.` });
    } catch (e) {
      toast({ title: "AI Error", description: "Failed to generate questions. Please try again.", variant: "destructive" });
    } finally {
      setIsAiLoading(false);
    }
  };

  const selectAiQuestion = (q: string) => {
    setText(q);
    setTopic(aiTopic);
    setIsAdding(true);
    setAiSuggestions([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight text-slate-900">Question Designer</h1>
          <p className="text-muted-foreground mt-1">Design topic-wise question tracks for your users.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="gap-2">
          <Plus className="w-4 h-4" />
          {isAdding ? "Cancel" : "Manual Add"}
        </Button>
      </div>

      {isAdding && (
        <Card className="border-none shadow-lg animate-in slide-in-from-top-4">
          <CardHeader>
            <CardTitle className="font-headline">Create Question</CardTitle>
            <CardDescription>Fill in the details to add a new question to the database.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Topic Name</label>
              <Input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Data Structures" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Pattern Name</label>
              <Input value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="e.g. Slidind Window" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-semibold">Question Text</label>
              <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter the question problem statement..." />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-semibold">Resource Link</label>
              <Input value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://leetcode.com/problems/..." />
            </div>
            <div className="md:col-span-2 mt-4">
              <Button onClick={handleAddQuestion} className="w-full h-12 text-lg font-headline font-bold shadow-md">Add to Database</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* AI Assistant Section */}
      <Card className="border-2 border-accent/20 bg-accent/5 shadow-none overflow-hidden">
        <CardHeader className="bg-accent/10 border-b border-accent/20">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent animate-pulse" />
            <CardTitle className="font-headline text-accent">AI Curriculum Assistant</CardTitle>
          </div>
          <CardDescription>Enter a topic and let AI suggest challenging technical questions for your curriculum.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div className="flex gap-3">
            <Input 
              value={aiTopic} 
              onChange={(e) => setAiTopic(e.target.value)} 
              placeholder="Enter topic (e.g. 'Binary Search', 'React State', 'System Design')..." 
              className="bg-white"
            />
            <Button onClick={handleAiGenerate} disabled={isAiLoading} className="bg-accent hover:bg-accent/90 gap-2 font-semibold min-w-[140px]">
              {isAiLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate
            </Button>
          </div>

          {aiSuggestions.length > 0 && (
            <div className="grid gap-3 pt-4">
              <p className="text-xs font-bold uppercase tracking-widest text-accent mb-1">AI Suggestions:</p>
              {aiSuggestions.map((s, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center justify-between p-3 bg-white border rounded-lg hover:border-accent hover:shadow-sm transition-all cursor-pointer group"
                  onClick={() => selectAiQuestion(s)}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-bold text-accent bg-accent/10 w-6 h-6 flex items-center justify-center rounded-full shrink-0">{idx + 1}</span>
                    <p className="text-sm font-medium leading-relaxed">{s}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                    Use <Plus className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* List Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-headline font-bold text-slate-800">Current Question Bank</h2>
        {questions.length === 0 ? (
          <div className="text-center py-12 bg-muted/20 rounded-xl border-2 border-dashed">
            <p className="text-muted-foreground">No questions added yet. Use the manual add or AI assistant to start building.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {questions.map((q) => (
              <Card key={q.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-5 flex items-center justify-between">
                  <div className="flex-1 min-w-0 pr-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">{q.topic}</Badge>
                      {q.pattern && <Badge variant="secondary" className="font-normal">{q.pattern}</Badge>}
                    </div>
                    <p className="font-semibold text-slate-800 leading-tight line-clamp-2">{q.text}</p>
                    {q.link && (
                      <a href={q.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline mt-2 font-medium">
                        <LinkIcon className="w-3 h-3" />
                        External Resource
                      </a>
                    )}
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={() => deleteQuestion(q.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

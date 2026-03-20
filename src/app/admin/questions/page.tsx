"use client";

import { useState } from "react";
import { useSkillStackStore } from "@/hooks/use-skillstack-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Trash2, Link as LinkIcon } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function AdminQuestions() {
  const { questions, addQuestion, deleteQuestion } = useSkillStackStore();
  const [isAdding, setIsAdding] = useState(false);
  const [topic, setTopic] = useState("");
  const [pattern, setPattern] = useState("");
  const [text, setText] = useState("");
  const [link, setLink] = useState("");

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

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight text-slate-900">Question Designer</h1>
          <p className="text-muted-foreground mt-1">Design topic-wise question tracks for your users.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="gap-2">
          <Plus className="w-4 h-4" />
          {isAdding ? "Cancel" : "Add New Question"}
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
              <Input value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="e.g. Sliding Window" />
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

      {/* List Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-headline font-bold text-slate-800">Current Question Bank</h2>
        {questions.length === 0 ? (
          <div className="text-center py-12 bg-muted/20 rounded-xl border-2 border-dashed">
            <p className="text-muted-foreground">No questions added yet. Click "Add New Question" to start building your curriculum.</p>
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

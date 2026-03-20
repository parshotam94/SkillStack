
"use client";

import { useState } from "react";
import { useSkillStackStore, Question } from "@/hooks/use-skillstack-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Trash2, Link as LinkIcon, Pencil, X, Search, Database } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function DesignQuestions() {
  const { questions, addQuestion, updateQuestion, deleteQuestion } = useSkillStackStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  
  const [topic, setTopic] = useState("");
  const [pattern, setPattern] = useState("");
  const [text, setText] = useState("");
  const [link, setLink] = useState("");

  const handleSaveQuestion = () => {
    if (!topic || !text) {
      toast({ title: "Error", description: "Topic and Question text are required.", variant: "destructive" });
      return;
    }

    if (editingId) {
      updateQuestion(editingId, { topic, pattern, text, link });
      toast({ title: "Success", description: "Question updated successfully." });
    } else {
      addQuestion({ topic, pattern, text, link });
      toast({ title: "Success", description: "Question added to curriculum." });
    }

    resetForm();
  };

  const handleEdit = (q: Question) => {
    setEditingId(q.id);
    setTopic(q.topic);
    setPattern(q.pattern);
    setText(q.text);
    setLink(q.link);
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setTopic("");
    setPattern("");
    setText("");
    setLink("");
    setEditingId(null);
    setIsAdding(false);
  };

  const filteredQuestions = questions.filter(q => 
    q.topic.toLowerCase().includes(search.toLowerCase()) || 
    q.text.toLowerCase().includes(search.toLowerCase()) ||
    q.pattern.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight text-slate-900">Curriculum Designer</h1>
          <p className="text-muted-foreground mt-1">Design and modify topic-wise question tracks for your learning roadmap.</p>
        </div>
        {!isAdding && (
          <Button onClick={() => setIsAdding(true)} className="gap-2 h-12 px-6 shadow-lg">
            <Plus className="w-4 h-4" />
            Add New Question
          </Button>
        )}
      </div>

      {isAdding && (
        <Card className="border-none shadow-xl animate-in slide-in-from-top-4 ring-1 ring-primary/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline">
                {editingId ? "Edit Question" : "Create Question"}
              </CardTitle>
              <CardDescription>
                Modify your curriculum database. These changes reflect globally on the DSA Sheet.
              </CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={resetForm}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Topic Name</label>
              <Input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. 03. Pattern: Two Pointers" className="h-12" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Pattern Name</label>
              <Input value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="e.g. Two Pointers" className="h-12" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-semibold">Question Problem Statement</label>
              <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter the problem name and difficulty, e.g. Valid Anagram (easy)" className="h-12" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-semibold">Reference URL</label>
              <Input value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://leetcode.com/problems/..." className="h-12" />
            </div>
            <div className="md:col-span-2 mt-4 flex gap-3">
              <Button onClick={handleSaveQuestion} className="flex-1 h-14 text-lg font-headline font-bold shadow-xl shadow-primary/20">
                {editingId ? "Update Database" : "Add to Database"}
              </Button>
              <Button variant="outline" onClick={resetForm} className="h-14 px-8 font-bold border-2">Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-xl font-headline font-bold text-slate-800 flex items-center gap-2">
            Curriculum Bank
            <Badge variant="secondary" className="ml-2 bg-primary/10 text-primary border-none">{questions.length} Items</Badge>
          </h2>
          <div className="relative w-full md:w-80">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
             <Input 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                placeholder="Search database..." 
                className="pl-10 h-10 bg-white border-none shadow-sm ring-1 ring-slate-200" 
             />
          </div>
        </div>
        
        <div className="grid gap-4">
          {filteredQuestions.map((q) => (
            <Card key={q.id} className="border-none shadow-sm hover:shadow-md transition-all group bg-white">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 font-bold">{q.topic}</Badge>
                    {q.pattern && <Badge variant="secondary" className="font-semibold text-slate-500">{q.pattern}</Badge>}
                  </div>
                  <p className="font-bold text-slate-800 text-lg leading-tight line-clamp-1 group-hover:text-primary transition-colors">{q.text}</p>
                  {q.link && (
                    <a href={q.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[10px] text-accent hover:underline mt-2 font-black uppercase tracking-widest">
                      <LinkIcon className="w-3 h-3" />
                      Reference Link
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-primary hover:bg-primary/10"
                    onClick={() => handleEdit(q)}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={() => deleteQuestion(q.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

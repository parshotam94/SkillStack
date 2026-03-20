
"use client";

import { useState } from "react";
import { useSkillStackStore, Note } from "@/hooks/use-skillstack-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Trash2, Search, FileText, X, Pencil, Lightbulb } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function UnifiedNotes() {
  const { notes, addNote, deleteNote, updateNote } = useSkillStackStore();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const handleSaveNote = () => {
    if (!title || !content) {
      toast({ title: "Validation Error", description: "Title and content are required.", variant: "destructive" });
      return;
    }

    if (editingId) {
      updateNote(editingId, { title, content });
      toast({ title: "Success", description: "Note updated successfully." });
    } else {
      addNote({ title, content });
      toast({ title: "Success", description: "Note published successfully." });
    }

    resetForm();
  };

  const handleEdit = (note: Note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setTitle("");
    setContent("");
    setEditingId(null);
    setIsAdding(false);
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(search.toLowerCase()) || 
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight text-slate-900">Technical Snippets</h1>
          <p className="text-muted-foreground mt-1">Quick tips, code snippets, and important architectural notes.</p>
        </div>
        {!isAdding && (
          <Button onClick={() => setIsAdding(true)} className="gap-2 h-12 px-6 shadow-lg bg-accent hover:bg-accent/90">
            <Plus className="w-4 h-4" />
            New Snippet
          </Button>
        )}
      </div>

      {isAdding && (
        <Card className="border-none shadow-xl animate-in slide-in-from-top-4 ring-1 ring-accent/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline">
                {editingId ? "Edit Snippet" : "Create New Snippet"}
              </CardTitle>
              <CardDescription>
                Share concise technical advice that persists in your dashboard.
              </CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={resetForm}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Snippet Title</label>
              <Input 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="e.g. Memory Safety in Rust" 
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Content</label>
              <Textarea 
                value={content} 
                onChange={(e) => setContent(e.target.value)} 
                placeholder="Share your advice here..." 
                className="min-h-[150px] leading-relaxed font-mono text-sm"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSaveNote} className="flex-1 h-14 text-lg font-headline font-bold bg-accent hover:bg-accent/90 shadow-xl shadow-accent/20">
                {editingId ? "Update Snippet" : "Publish Snippet"}
              </Button>
              <Button variant="outline" onClick={resetForm} className="h-14 px-8 font-bold border-2">Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-headline font-bold text-slate-800 flex items-center gap-2">
            Published Notes
            <Badge variant="secondary" className="bg-accent/10 text-accent border-none">{notes.length}</Badge>
          </h2>
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              placeholder="Search snippets..." 
              className="pl-10 h-10 bg-white border-none shadow-sm ring-1 ring-slate-200" 
            />
          </div>
        </div>

        <div className="grid gap-6">
          {filteredNotes.map((note) => (
            <Card key={note.id} className="border-none shadow-sm hover:shadow-md transition-all group border-l-4 border-accent bg-white">
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                      <Lightbulb className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 group-hover:text-accent transition-colors">{note.title}</h3>
                      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-1">
                        UPDATED {new Date(note.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-muted-foreground hover:text-accent hover:bg-accent/10"
                      onClick={() => handleEdit(note)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      onClick={() => deleteNote(note.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-xl p-6 text-sm text-slate-700 leading-relaxed font-mono italic border-l-2 border-accent/20">
                  {note.content}
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredNotes.length === 0 && (
            <div className="text-center py-24 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
               <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
               <p className="text-slate-500 font-medium">No snippets found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

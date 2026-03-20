"use client";

import { useState } from "react";
import { useSkillStackStore, Note } from "@/hooks/use-skillstack-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Trash2, Search, FileText, X, Pencil } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function AdminNotes() {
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
      toast({ title: "Success", description: "Note published to user dashboards." });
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
          <h1 className="text-3xl font-headline font-bold tracking-tight text-slate-900">Manage Notes</h1>
          <p className="text-muted-foreground mt-1">Publish quick tips, updates, or technical snippets to users.</p>
        </div>
        {!isAdding && (
          <Button onClick={() => setIsAdding(true)} className="gap-2 bg-accent hover:bg-accent/90">
            <Plus className="w-4 h-4" />
            New Note
          </Button>
        )}
      </div>

      {isAdding && (
        <Card className="border-none shadow-lg animate-in slide-in-from-top-4 ring-1 ring-accent/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline">
                {editingId ? "Edit Note" : "Create New Note"}
              </CardTitle>
              <CardDescription>
                {editingId ? "Update existing note content." : "This note will appear in the 'Quick Notes' sidebar for all users."}
              </CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={resetForm}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Note Title</label>
              <Input 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="e.g. Tips for Sliding Window" 
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Content</label>
              <Textarea 
                value={content} 
                onChange={(e) => setContent(e.target.value)} 
                placeholder="Share your technical advice or snippets here..." 
                className="min-h-[150px] leading-relaxed"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSaveNote} className="flex-1 h-12 text-lg font-headline font-bold bg-accent hover:bg-accent/90">
                {editingId ? "Update Note" : "Publish Note"}
              </Button>
              <Button variant="outline" onClick={resetForm} className="h-12 px-6">Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-headline font-bold text-slate-800 flex items-center gap-2">
            Published Notes
            <Badge variant="secondary" className="bg-accent/10 text-accent border-none">{notes.length}</Badge>
          </h2>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              placeholder="Search notes..." 
              className="pl-10 h-10 bg-card border-none shadow-sm ring-1 ring-slate-200" 
            />
          </div>
        </div>

        {filteredNotes.length === 0 ? (
          <div className="text-center py-16 bg-muted/20 rounded-2xl border-2 border-dashed">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-6 h-6 text-muted-foreground opacity-50" />
            </div>
            <p className="text-muted-foreground italic font-medium">No notes found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredNotes.map((note) => (
              <Card key={note.id} className="border-none shadow-sm hover:shadow-md transition-all group border-l-4 border-accent">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-800 group-hover:text-accent transition-colors">{note.title}</h3>
                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest flex items-center gap-2">
                          Published {new Date(note.createdAt).toLocaleDateString()}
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
                  <div className="bg-slate-50/50 rounded-lg p-4 text-sm text-slate-600 leading-relaxed italic border-l-2 border-accent/20">
                    "{note.content}"
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

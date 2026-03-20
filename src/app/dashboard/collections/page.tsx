"use client";

import { useState } from "react";
import { useSkillStackStore, Collection, CollectionNote } from "@/hooks/use-skillstack-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Trash2, Pencil, FolderKanban, ChevronRight, ArrowLeft, FileText, Search } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function CustomCollections() {
  const { 
    collections, 
    collectionNotes, 
    addCollection, 
    updateCollection, 
    deleteCollection, 
    addCollectionNote, 
    updateCollectionNote, 
    deleteCollectionNote,
    isLoaded 
  } = useSkillStackStore();

  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);
  const [isAddingSection, setIsAddingSection] = useState(false);
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states for Section
  const [sectionName, setSectionName] = useState("");
  const [sectionDesc, setSectionDesc] = useState("");

  // Form states for Note
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");

  const activeCollection = collections.find(c => c.id === activeCollectionId);
  const activeNotes = collectionNotes.filter(n => n.collectionId === activeCollectionId);

  const handleSaveSection = () => {
    if (!sectionName) {
      toast({ title: "Error", description: "Section name is required.", variant: "destructive" });
      return;
    }

    if (editingId) {
      updateCollection(editingId, { name: sectionName, description: sectionDesc });
      toast({ title: "Success", description: "Collection updated." });
    } else {
      addCollection({ name: sectionName, description: sectionDesc });
      toast({ title: "Success", description: "New collection created." });
    }

    resetSectionForm();
  };

  const handleSaveNote = () => {
    if (!noteTitle || !activeCollectionId) return;

    if (editingId) {
      updateCollectionNote(editingId, { title: noteTitle, content: noteContent });
      toast({ title: "Success", description: "Note updated." });
    } else {
      addCollectionNote({ collectionId: activeCollectionId, title: noteTitle, content: noteContent });
      toast({ title: "Success", description: "Note added to collection." });
    }

    resetNoteForm();
  };

  const resetSectionForm = () => {
    setSectionName("");
    setSectionDesc("");
    setEditingId(null);
    setIsAddingSection(false);
  };

  const resetNoteForm = () => {
    setNoteTitle("");
    setNoteContent("");
    setEditingId(null);
    setIsAddingNote(false);
  };

  const handleEditSection = (c: Collection) => {
    setSectionName(c.name);
    setSectionDesc(c.description);
    setEditingId(c.id);
    setIsAddingSection(true);
  };

  const handleEditNote = (n: CollectionNote) => {
    setNoteTitle(n.title);
    setNoteContent(n.content);
    setEditingId(n.id);
    setIsAddingNote(true);
  };

  if (!isLoaded) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight text-slate-900">
            {activeCollectionId ? activeCollection?.name : "My Knowledge Collections"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {activeCollectionId 
              ? activeCollection?.description || "Curate your own technical insights for this section."
              : "Create custom folders for specific topics like Databases, Cloud, or System Design."}
          </p>
        </div>
        {!activeCollectionId && !isAddingSection && (
          <Button onClick={() => setIsAddingSection(true)} className="gap-2 h-12 px-6">
            <Plus className="w-4 h-4" />
            New Management Section
          </Button>
        )}
        {activeCollectionId && (
          <Button variant="outline" onClick={() => setActiveCollectionId(null)} className="gap-2 h-12 px-6 font-bold">
            <ArrowLeft className="w-4 h-4" />
            All Collections
          </Button>
        )}
      </div>

      {/* Adding/Editing Section Form */}
      {isAddingSection && !activeCollectionId && (
        <Card className="border-none shadow-xl ring-1 ring-primary/5">
          <CardHeader>
            <CardTitle className="font-headline">{editingId ? "Edit Section" : "Create New Management Section"}</CardTitle>
            <CardDescription>Give your personalized management folder a name and purpose.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Section Name</label>
              <Input 
                value={sectionName} 
                onChange={(e) => setSectionName(e.target.value)} 
                placeholder="e.g. Distributed Databases" 
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Description (Optional)</label>
              <Textarea 
                value={sectionDesc} 
                onChange={(e) => setSectionDesc(e.target.value)} 
                placeholder="What will you manage in this section?" 
                className="min-h-[100px]"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSaveSection} className="flex-1 h-12 font-bold">
                {editingId ? "Update Section" : "Create Section"}
              </Button>
              <Button variant="outline" onClick={resetSectionForm} className="h-12 px-6">Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main View: Grid of Collections */}
      {!activeCollectionId && !isAddingSection && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((c) => (
            <Card key={c.id} className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <FolderKanban className="w-6 h-6" />
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" onClick={() => handleEditSection(c)} className="h-8 w-8 text-muted-foreground hover:text-primary">
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteCollection(c.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{c.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-6 h-10">
                  {c.description || "No description provided."}
                </p>
                <div className="flex items-center justify-between pt-4 border-t">
                  <Badge variant="secondary" className="bg-slate-100 text-slate-500 font-bold border-none">
                    {collectionNotes.filter(n => n.collectionId === c.id).length} Notes
                  </Badge>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto font-bold text-primary flex items-center gap-1 group/btn"
                    onClick={() => setActiveCollectionId(c.id)}
                  >
                    Open Section <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {collections.length === 0 && (
            <div className="col-span-full py-24 bg-slate-50 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center text-muted-foreground">
              <FolderKanban className="w-12 h-12 opacity-20 mb-4" />
              <p className="font-medium italic">You haven't created any custom management sections yet.</p>
              <Button variant="link" onClick={() => setIsAddingSection(true)} className="mt-2 font-bold text-primary">Add your first section</Button>
            </div>
          )}
        </div>
      )}

      {/* Detail View: Notes inside a Collection */}
      {activeCollectionId && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-headline font-bold text-slate-800 flex items-center gap-2">
              Curated Insights
              <Badge variant="secondary" className="bg-primary/10 text-primary">{activeNotes.length} Items</Badge>
            </h2>
            {!isAddingNote && (
              <Button onClick={() => setIsAddingNote(true)} className="gap-2 shadow-lg">
                <Plus className="w-4 h-4" />
                Add Curated Note
              </Button>
            )}
          </div>

          {isAddingNote && (
            <Card className="border-none shadow-xl animate-in slide-in-from-top-4">
              <CardHeader>
                <CardTitle className="font-headline">{editingId ? "Edit Note" : "New Curated Note"}</CardTitle>
                <CardDescription>Add a new piece of technical content to this collection.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Note Title</label>
                  <Input 
                    value={noteTitle} 
                    onChange={(e) => setNoteTitle(e.target.value)} 
                    placeholder="e.g. B-Trees vs LSM Trees" 
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Content</label>
                  <Textarea 
                    value={noteContent} 
                    onChange={(e) => setNoteContent(e.target.value)} 
                    placeholder="Write your detailed technical content here..." 
                    className="min-h-[200px] font-mono text-sm leading-relaxed"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button onClick={handleSaveNote} className="flex-1 h-12 font-bold">
                    {editingId ? "Update Note" : "Save to Collection"}
                  </Button>
                  <Button variant="outline" onClick={resetNoteForm} className="h-12 px-6">Cancel</Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid gap-6">
            {activeNotes.map((note) => (
              <Card key={note.id} className="border-none shadow-sm hover:shadow-md transition-all group bg-white border-l-4 border-primary">
                <CardContent className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-800 group-hover:text-primary transition-colors">{note.title}</h3>
                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-1">
                          ADDED {new Date(note.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" onClick={() => handleEditNote(note)} className="text-muted-foreground hover:text-primary">
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteCollectionNote(note.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="bg-slate-50/80 rounded-xl p-6 text-sm text-slate-700 leading-relaxed font-mono whitespace-pre-wrap italic border-l-2 border-primary/20">
                    {note.content}
                  </div>
                </CardContent>
              </Card>
            ))}
            {activeNotes.length === 0 && !isAddingNote && (
              <div className="text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed">
                <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 font-medium">This collection is empty. Start adding curated content!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

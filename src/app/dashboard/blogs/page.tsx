
"use client";

import { useState } from "react";
import { useSkillStackStore } from "@/hooks/use-skillstack-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Trash2, Image as ImageIcon, Search, ChevronRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function UnifiedBlogs() {
  const { blogs, addBlog, deleteBlog } = useSkillStackStore();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageHint, setImageHint] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [search, setSearch] = useState("");

  const handleAddBlog = () => {
    if (!title || !content) {
      toast({ title: "Validation Error", description: "Title and content are required.", variant: "destructive" });
      return;
    }
    addBlog({
      title,
      content,
      author: "Admin",
      imageUrl: imageHint ? `https://picsum.photos/seed/${imageHint}/600/400` : undefined,
    });
    setTitle("");
    setContent("");
    setImageHint("");
    setIsAdding(false);
    toast({ title: "Success", description: "Blog post published successfully." });
  };

  const filteredBlogs = blogs.filter(b => 
    b.title.toLowerCase().includes(search.toLowerCase()) || 
    b.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight text-slate-900 text-balance">Curated Articles</h1>
          <p className="text-muted-foreground mt-1">Explore expert-led blogs or publish new technical insights.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="gap-2 shadow-lg h-12 px-6">
          <Plus className="w-4 h-4" />
          {isAdding ? "Cancel" : "Publish Article"}
        </Button>
      </div>

      {isAdding && (
        <Card className="border-none shadow-xl bg-card animate-in slide-in-from-top-4 ring-1 ring-primary/5">
          <CardHeader>
            <CardTitle className="font-headline">Create New Blog Post</CardTitle>
            <CardDescription>Fill in the details below to publish a new article to the dashboard.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Title</label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter a compelling title..." className="h-12" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Content (Markdown supported)</label>
              <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your content here..." className="min-h-[200px] leading-relaxed" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Image Seed (Optional)</label>
              <div className="flex gap-2">
                <Input value={imageHint} onChange={(e) => setImageHint(e.target.value)} placeholder="e.g. 'coding', 'office', 'nature'..." />
                <div className="bg-muted px-3 flex items-center rounded border">
                  <ImageIcon className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </div>
            <Button onClick={handleAddBlog} className="w-full h-14 text-lg font-headline font-bold shadow-xl shadow-primary/20">Publish Article</Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            value={search} 
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..." 
            className="pl-10 h-12 bg-white shadow-sm border-none ring-1 ring-slate-200" 
          />
        </div>
        
        {filteredBlogs.map((blog) => (
          <Card key={blog.id} className="border-none shadow-sm overflow-hidden group hover:shadow-md transition-all">
            <div className="flex flex-col md:flex-row h-full">
              {blog.imageUrl && (
                <div className="md:w-56 h-48 md:h-auto overflow-hidden shrink-0">
                  <img src={blog.imageUrl} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="flex-1 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-primary/10 text-primary border-none font-bold">Article</Badge>
                      <span className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.15em]">
                        {new Date(blog.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mt-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => deleteBlog(blog.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <h3 className="text-2xl font-headline font-bold text-slate-800 line-clamp-2 group-hover:text-primary transition-colors">{blog.title}</h3>
                  <p className="text-sm text-muted-foreground mt-4 line-clamp-3 leading-relaxed">{blog.content}</p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">
                    BY {blog.author.toUpperCase()}
                  </span>
                  <Button variant="link" className="p-0 text-accent font-bold group/btn flex items-center gap-1">
                    READ FULL ARTICLE <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

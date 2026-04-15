import React from 'react';
import { Camera, MapPin, Tag, MessageSquare, ThumbsUp, Send, Plus, X, Filter, FileText, File, Check, ChevronDown, Search, Paperclip, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { cn } from '../lib/utils';
import { Post, Attachment } from '../types';
import { subscribeToPosts, createPost, toggleLike } from '../services/firebaseService';
import { analyzeFieldInsights } from '../services/geminiService';
import { auth } from '../firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

const DEFAULT_BRANDS = ['Tulsi Royal Khajoor (TRK)', 'Tulsi'];
const OUTLET_TYPES = ['Retailer', 'Wholesaler', 'Distributor', 'Super Stockist', 'Company Depot'];

export default function Insights() {
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState(true);
  
  // Filters state
  const [selectedBrands, setSelectedBrands] = React.useState<string[]>([]);
  const [selectedOutletTypes, setSelectedOutletTypes] = React.useState<string[]>([]);

  React.useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });

    const unsubscribePosts = subscribeToPosts((fetchedPosts) => {
      setPosts(fetchedPosts);
      setLoading(false);
    });

    return () => {
      unsubscribeAuth();
      unsubscribePosts();
    };
  }, []);

  // Derive dynamic brands from posts
  const allBrands = React.useMemo(() => {
    const brands = new Set(DEFAULT_BRANDS);
    posts.forEach(post => {
      if (post.brands) {
        post.brands.forEach(b => brands.add(b));
      }
    });
    return Array.from(brands).sort();
  }, [posts]);

  // Derive dynamic tags from posts
  const allTags = React.useMemo(() => {
    const tags = new Set<string>();
    posts.forEach(post => {
      if (post.tags) {
        post.tags.forEach(t => tags.add(t));
      }
    });
    return Array.from(tags).sort();
  }, [posts]);

  const filteredPosts = React.useMemo(() => {
    return posts.filter(post => {
      const brandMatch = selectedBrands.length === 0 || (post.brands && post.brands.some(b => selectedBrands.includes(b)));
      const outletMatch = selectedOutletTypes.length === 0 || selectedOutletTypes.includes(post.outletType);
      return brandMatch && outletMatch;
    });
  }, [posts, selectedBrands, selectedOutletTypes]);

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [aiSummary, setAiSummary] = React.useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [showAiSummary, setShowAiSummary] = React.useState(false);

  const [newPost, setNewPost] = React.useState({
    caption: '',
    tags: [] as string[],
    location: '',
    outletType: OUTLET_TYPES[0],
    brands: [] as string[],
    attachments: [] as Attachment[],
  });

  const [tagInput, setTagInput] = React.useState('');
  const [brandInput, setBrandInput] = React.useState('');

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      alert("Please join as a contributor to share insights.");
      return;
    }

    if (newPost.brands.length === 0) {
      alert("Please select or add at least one brand.");
      return;
    }

    try {
      await createPost({
        userId: currentUser.uid,
        userName: currentUser.displayName || currentUser.email?.split('@')[0] || 'Anonymous',
        imageUrl: newPost.attachments.find(a => a.type === 'image')?.url || '',
        caption: newPost.caption,
        tags: newPost.tags,
        location: newPost.location,
        outletType: newPost.outletType,
        brands: newPost.brands,
        attachments: newPost.attachments
      });
      
      setIsModalOpen(false);
      setNewPost({ 
        caption: '', 
        tags: [], 
        location: '', 
        outletType: OUTLET_TYPES[0], 
        brands: [], 
        attachments: [] 
      });
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  const handleLike = async (postId: string, likes: string[]) => {
    if (!currentUser) return;
    const isLiked = likes.includes(currentUser.uid);
    await toggleLike(postId, currentUser.uid, isLiked);
  };

  const handleGenerateSummary = async () => {
    if (posts.length === 0) return;
    
    setIsAnalyzing(true);
    setShowAiSummary(true);
    
    try {
      const insights = posts.map(p => `${p.userName} (${p.location}): ${p.caption} [Brands: ${p.brands?.join(', ')}]`);
      const summary = await analyzeFieldInsights(insights);
      setAiSummary(summary);
    } catch (error) {
      console.error("Summary generation error:", error);
      setAiSummary("Failed to generate analysis. Please try again later.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const toggleFilter = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const type = file.type.startsWith('image/') ? 'image' : 
                   file.type === 'application/pdf' ? 'pdf' :
                   file.type.includes('presentation') || file.name.endsWith('.ppt') || file.name.endsWith('.pptx') ? 'ppt' : 'other';
      
      // Simulating upload with object URL
      const url = URL.createObjectURL(file);
      setNewPost(prev => ({
        ...prev,
        attachments: [...prev.attachments, { url, name: file.name, type: type as any }]
      }));
    });
  };

  const removeAttachment = (index: number) => {
    setNewPost(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Field Insights</h1>
          <p className="mt-2 text-gray-600">Real-time market observations from analysts and interns across India.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-6 py-3 bg-red-700 text-white font-bold rounded-2xl hover:bg-red-800 transition-all shadow-lg shadow-red-200"
        >
          <Plus className="w-5 h-5" /> Share Insight
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="md:col-span-1 space-y-8">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm sticky top-24">
            <div className="flex items-center gap-2 mb-6">
              <Filter className="w-4 h-4 text-gray-400" />
              <h2 className="font-bold text-gray-900">Filters</h2>
            </div>
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-3">Brand</label>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {allBrands.map(brand => (
                    <label key={brand} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-red-700">
                      <input 
                        type="checkbox" 
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleFilter(selectedBrands, setSelectedBrands, brand)}
                        className="rounded border-gray-300 text-red-700 focus:ring-red-700" 
                      />
                      {brand}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-3">Outlet Type</label>
                <div className="space-y-2">
                  {OUTLET_TYPES.map(type => (
                    <label key={type} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-red-700">
                      <input 
                        type="checkbox" 
                        checked={selectedOutletTypes.includes(type)}
                        onChange={() => toggleFilter(selectedOutletTypes, setSelectedOutletTypes, type)}
                        className="rounded border-gray-300 text-red-700 focus:ring-red-700" 
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </div>
              {(selectedBrands.length > 0 || selectedOutletTypes.length > 0) && (
                <button 
                  onClick={() => { setSelectedBrands([]); setSelectedOutletTypes([]); }}
                  className="text-xs font-bold text-red-700 hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="md:col-span-3 space-y-8">
          {/* AI Summary Section */}
          <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-6 flex items-center justify-between border-b border-gray-50 bg-gray-50/50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-red-700" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">AI Market Intelligence</h2>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Powered by Gemini</p>
                </div>
              </div>
              <button 
                onClick={handleGenerateSummary}
                disabled={isAnalyzing || posts.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-sm font-bold text-gray-700 rounded-xl hover:bg-gray-50 transition-all disabled:opacity-50"
              >
                {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-red-700" />}
                {aiSummary ? 'Refresh Analysis' : 'Analyze Trends'}
              </button>
            </div>
            
            <AnimatePresence>
              {showAiSummary && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-8 bg-white">
                    {isAnalyzing ? (
                      <div className="flex flex-col items-center justify-center py-12 space-y-4">
                        <Loader2 className="w-8 h-8 text-red-700 animate-spin" />
                        <p className="text-sm text-gray-500 font-medium animate-pulse">Synthesizing market intelligence from {posts.length} field reports...</p>
                      </div>
                    ) : aiSummary ? (
                      <div className="prose prose-sm max-w-none prose-red prose-headings:font-bold prose-headings:text-gray-900 prose-p:text-gray-600 prose-li:text-gray-600">
                        <Markdown>{aiSummary}</Markdown>
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {loading ? (
            <div className="space-y-8">
              {[1, 2].map(i => (
                <div key={i} className="h-96 bg-gray-100 rounded-3xl animate-pulse" />
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
              <p className="text-gray-500">No insights match your filters.</p>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                <div className="p-6 flex items-center justify-between border-b border-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 font-bold">
                      {post.userName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{post.userName}</h3>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {post.location} • {new Date(post.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-[10px] font-bold uppercase rounded-full">
                      {post.outletType}
                    </span>
                  </div>
                </div>
                
                {post.imageUrl && (
                  <div className="aspect-video bg-gray-100 overflow-hidden">
                    <img src={post.imageUrl} alt="Insight" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}
                
                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {post.brands?.map(brand => (
                      <span key={brand} className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-wider border border-emerald-100">
                        {brand}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed">{post.caption}</p>
                  
                  {post.attachments && post.attachments.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                      {post.attachments.map((att, i) => (
                        <a 
                          key={i} 
                          href={att.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-100 rounded-xl hover:bg-gray-100 transition-colors group"
                        >
                          {att.type === 'image' ? <Camera className="w-4 h-4 text-blue-500" /> : 
                           att.type === 'pdf' ? <FileText className="w-4 h-4 text-red-500" /> :
                           att.type === 'ppt' ? <File className="w-4 h-4 text-amber-500" /> : <Paperclip className="w-4 h-4 text-gray-500" />}
                          <span className="text-xs font-medium text-gray-600 truncate group-hover:text-gray-900">{att.name}</span>
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium text-red-700 bg-red-50 px-2 py-1 rounded-lg">#{tag}</span>
                    ))}
                  </div>
                  
                  <div className="pt-4 border-t border-gray-50 flex items-center gap-6">
                    <button 
                      onClick={() => handleLike(post.id, post.likes)}
                      className={cn(
                        "flex items-center gap-2 text-sm font-medium transition-colors",
                        currentUser && post.likes.includes(currentUser.uid) ? "text-red-700" : "text-gray-500 hover:text-red-700"
                      )}
                    >
                      <ThumbsUp className={cn("w-5 h-5", currentUser && post.likes.includes(currentUser.uid) && "fill-current")} /> {post.likes.length}
                    </button>
                    <button className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-red-700 transition-colors">
                      <MessageSquare className="w-5 h-5" /> 0 Comments
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Create Post Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
                <h2 className="text-xl font-bold text-gray-900">Share Field Insight</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleCreatePost} className="p-6 space-y-6 overflow-y-auto flex-grow custom-scrollbar">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-1">
                    Insight Description <span className="text-red-500">*</span>
                  </label>
                  <textarea 
                    required
                    value={newPost.caption}
                    onChange={(e) => setNewPost({...newPost, caption: e.target.value})}
                    placeholder="What did you observe in the market?"
                    className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-transparent transition-all resize-none"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center gap-1">
                      Location <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        required
                        type="text"
                        value={newPost.location}
                        onChange={(e) => setNewPost({...newPost, location: e.target.value})}
                        placeholder="City, Area"
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-700 transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center gap-1">
                      Outlet Type <span className="text-red-500">*</span>
                    </label>
                    <select 
                      required
                      value={newPost.outletType}
                      onChange={(e) => setNewPost({...newPost, outletType: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-700 transition-all"
                    >
                      {OUTLET_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-1">
                    Brands <span className="text-red-500">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {newPost.brands.map(brand => (
                      <span key={brand} className="flex items-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-100">
                        {brand}
                        <button type="button" onClick={() => toggleFilter(newPost.brands, (val) => setNewPost(p => ({...p, brands: typeof val === 'function' ? val(p.brands) : val})), brand)}>
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text"
                      value={brandInput}
                      onChange={(e) => setBrandInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && brandInput.trim()) {
                          e.preventDefault();
                          if (!newPost.brands.includes(brandInput.trim())) {
                            setNewPost(p => ({...p, brands: [...p.brands, brandInput.trim()]}));
                          }
                          setBrandInput('');
                        }
                      }}
                      placeholder="Type to search or add new brand..."
                      className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-700 transition-all"
                    />
                    {brandInput && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 max-h-40 overflow-y-auto">
                        {allBrands.filter(b => b.toLowerCase().includes(brandInput.toLowerCase()) && !newPost.brands.includes(b)).map(b => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => {
                              setNewPost(p => ({...p, brands: [...p.brands, b]}));
                              setBrandInput('');
                            }}
                            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between"
                          >
                            {b} <Plus className="w-3 h-3 text-gray-400" />
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            if (!newPost.brands.includes(brandInput.trim())) {
                              setNewPost(p => ({...p, brands: [...p.brands, brandInput.trim()]}));
                            }
                            setBrandInput('');
                          }}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 text-red-700 font-bold flex items-center justify-between"
                        >
                          Add "{brandInput}" <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Tags</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {newPost.tags.map(tag => (
                      <span key={tag} className="flex items-center gap-1 px-2 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-lg border border-red-100">
                        #{tag}
                        <button type="button" onClick={() => toggleFilter(newPost.tags, (val) => setNewPost(p => ({...p, tags: typeof val === 'function' ? val(p.tags) : val})), tag)}>
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && tagInput.trim()) {
                          e.preventDefault();
                          const tag = tagInput.trim().replace(/^#/, '');
                          if (!newPost.tags.includes(tag)) {
                            setNewPost(p => ({...p, tags: [...p.tags, tag]}));
                          }
                          setTagInput('');
                        }
                      }}
                      placeholder="Add tags (e.g. HighMargin, NewLaunch)..."
                      className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-700 transition-all"
                    />
                    {tagInput && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 max-h-40 overflow-y-auto">
                        {allTags.filter(t => t.toLowerCase().includes(tagInput.toLowerCase()) && !newPost.tags.includes(t)).map(t => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              setNewPost(p => ({...p, tags: [...p.tags, t]}));
                              setTagInput('');
                            }}
                            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between"
                          >
                            #{t} <Plus className="w-3 h-3 text-gray-400" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-bold text-gray-700">Attachments (Photos, PDF, PPT)</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {newPost.attachments.map((att, i) => (
                      <div key={i} className="relative aspect-square bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden group">
                        {att.type === 'image' ? (
                          <img src={att.url} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center">
                            {att.type === 'pdf' ? <FileText className="w-8 h-8 text-red-500" /> : <File className="w-8 h-8 text-amber-500" />}
                            <span className="text-[10px] font-medium text-gray-500 truncate w-full mt-1">{att.name}</span>
                          </div>
                        )}
                        <button 
                          type="button"
                          onClick={() => removeAttachment(i)}
                          className="absolute top-1 right-1 p-1 bg-white/80 rounded-full text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <label className="aspect-square border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-red-200 hover:text-red-700 transition-all cursor-pointer">
                      <Camera className="w-6 h-6" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Add File</span>
                      <input 
                        type="file" 
                        multiple 
                        accept="image/*,.pdf,.ppt,.pptx" 
                        onChange={handleFileUpload}
                        className="hidden" 
                      />
                    </label>
                  </div>
                </div>
                
                <button 
                  type="submit"
                  className="w-full py-4 bg-red-700 text-white font-bold rounded-2xl hover:bg-red-800 transition-all flex items-center justify-center gap-2 sticky bottom-0"
                >
                  <Send className="w-5 h-5" /> Post Insight
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

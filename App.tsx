
import React, { useState, useEffect } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import Navigation from './components/Navigation';
import PostCard from './components/PostCard';
import SupportCenter from './components/SupportCenter';
import FeatureHub from './components/FeatureHub';
import Auth from './components/Auth';
import AiLab from './components/AiLab';
import ToolVault from './components/ToolVault';
import CourseHub from './components/CourseHub';
import LiveStream from './components/LiveStream';
import AiDirectory from './components/AiDirectory';
import { Post, AppView, User } from './types';
import { authService } from './services/authService';
import { getLiveTechPulse } from './services/geminiService';
import { Search, Send, Image as ImageIcon, Video, Sparkles, Globe, Heart, X, Cpu, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

const INITIAL_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    userName: 'Akin S. Sokpah',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Akin',
    content: 'Welcome to AkinTech: The Engineering Nexus. 🚀\n\nWe have deployed the full utility suite including FRP Tools, Virtual Banking ($100 balance), and our scholarship programs for Liberian youth. Everything is LIVE and optimized for Vercel deployment.\n\nSupport the journey: MoMo +231889183557',
    timestamp: 'Just now',
    likes: 85400,
    comments: 3200,
    shares: 4100,
    isGlobal: true,
    mediaUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200'
  }
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<AppView>('feed');
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [postContent, setPostContent] = useState('');
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [newsPulse, setNewsPulse] = useState<string[]>([]);

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) setCurrentUser(user);
    setIsLoaded(true);

    const loadPulse = async () => {
      const news = await getLiveTechPulse();
      setNewsPulse(news);
    };
    loadPulse();

    const reminder = setTimeout(() => {
      if (user) setShowSupportModal(true);
    }, 45000);
    return () => clearTimeout(reminder);
  }, []);

  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user);
    setView('feed');
  };

  const handlePost = () => {
    if (!postContent.trim() || !currentUser) return;
    const newPost: Post = {
      id: Date.now().toString(),
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      content: postContent,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
      shares: 0,
      isGlobal: true
    };
    setPosts([newPost, ...posts]);
    setPostContent('');
  };

  if (!isLoaded) return null;
  if (!currentUser) return <Auth onAuthSuccess={handleAuthSuccess} />;

  const renderContent = () => {
    switch (view) {
      case 'feed':
        return (
          <div className="max-w-2xl mx-auto pt-4 pb-32">
            {/* Live Data Ticker */}
            <div className="bg-[#0a0d14] border border-white/5 rounded-2xl p-4 mb-10 overflow-hidden relative shadow-2xl">
               <div className="flex items-center gap-3 relative z-10 bg-[#0a0d14] pr-4">
                  <TrendingUp className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400 whitespace-nowrap">Global Pulse:</span>
               </div>
               <div className="absolute top-4 left-36 right-0 whitespace-nowrap animate-marquee">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 flex gap-12">
                     {newsPulse.length > 0 ? newsPulse.map((n, i) => <span key={i}>• {n}</span>) : <span>• Synchronizing Global Nexus Data...</span>}
                     {newsPulse.map((n, i) => <span key={i + 10}>• {n}</span>)}
                  </p>
               </div>
            </div>

            {/* Enhanced Post Creator */}
            <div className="glass-panel rounded-[3rem] p-10 mb-12 border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)] relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-600 via-blue-500 to-indigo-600"></div>
               <div className="flex gap-6 mb-8">
                  <img src={currentUser.avatar} className="w-20 h-20 rounded-[2rem] ring-4 ring-cyan-500/10 shadow-2xl" alt="Avatar" />
                  <textarea 
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    placeholder={`What's your engineering update, ${currentUser.name.split(' ')[0]}?`}
                    className="w-full bg-white/5 rounded-[2rem] p-8 text-white placeholder-gray-500 border border-white/5 focus:outline-none focus:border-cyan-500/50 resize-none h-40 transition-all font-medium text-lg leading-relaxed shadow-inner"
                  />
               </div>
               <div className="flex justify-between items-center pt-8 border-t border-white/5">
                 <div className="flex gap-4">
                    <button onClick={() => setView('ai-lab')} className="p-4 bg-white/5 rounded-2xl hover:bg-cyan-500/20 text-gray-500 hover:text-cyan-400 transition-all group/btn"><Sparkles className="w-6 h-6 group-hover/btn:scale-110 transition-transform" /></button>
                    <button onClick={() => setView('live')} className="p-4 bg-white/5 rounded-2xl hover:bg-rose-500/20 text-gray-500 hover:text-rose-400 transition-all group/btn"><Video className="w-6 h-6 group-hover/btn:scale-110 transition-transform" /></button>
                    <button className="p-4 bg-white/5 rounded-2xl hover:bg-amber-500/20 text-gray-500 hover:text-amber-400 transition-all group/btn"><ImageIcon className="w-6 h-6 group-hover/btn:scale-110 transition-transform" /></button>
                 </div>
                 <button 
                  onClick={handlePost}
                  disabled={!postContent.trim()}
                  className="bg-white text-black font-black px-14 py-5 rounded-[1.5rem] shadow-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-30 flex items-center gap-3 uppercase tracking-[0.25em] text-xs"
                 >
                   Broadcast <Zap className="w-4 h-4 fill-current" />
                 </button>
               </div>
            </div>

            <div className="space-y-12">
              {posts.map(post => <PostCard key={post.id} post={post} dataSavingMode={false} />)}
            </div>
          </div>
        );
      case 'vault': return <ToolVault />;
      case 'courses':
      case 'scholarships': return <CourseHub />;
      case 'live': return <LiveStream />;
      case 'ai-directory': return <AiDirectory />;
      case 'visa-gen': return <ToolVault />; 
      case 'ai-lab': return <AiLab />;
      case 'support': return <SupportCenter />;
      case 'profile':
        return (
          <div className="max-w-4xl mx-auto py-12 px-4 animate-in slide-in-from-bottom-8 duration-700">
             <div className="glass-panel rounded-[4rem] p-16 text-center relative overflow-hidden shadow-2xl border-white/10">
                <div className="absolute top-0 left-0 w-full h-56 bg-gradient-to-r from-cyan-900 via-blue-900 to-indigo-950"></div>
                <div className="relative z-10 pt-24">
                   <div className="relative inline-block mb-10">
                      <img src={currentUser.avatar} className="w-52 h-52 rounded-[3.5rem] mx-auto border-8 border-[#010309] shadow-2xl ring-2 ring-cyan-500/30" alt="Avatar" />
                      <div className="absolute -bottom-4 -right-4 bg-cyan-600 p-4 rounded-3xl shadow-2xl border-4 border-[#010309]">
                         <ShieldCheck className="w-8 h-8 text-white" />
                      </div>
                   </div>
                   <h2 className="text-6xl font-black mb-3 tracking-tighter uppercase text-white">{currentUser.name}</h2>
                   <p className="text-cyan-400 font-black mb-12 uppercase tracking-[0.5em] text-sm">{currentUser.handle}</p>
                   
                   <div className="grid grid-cols-3 gap-8 mb-16 max-w-4xl mx-auto">
                      <div className="bg-white/5 p-10 rounded-[3rem] border border-white/5 shadow-inner group hover:bg-white/10 transition-colors">
                        <p className="text-4xl font-black text-white">{currentUser.impactScore}</p>
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em] mt-3">Impact Nodes</p>
                      </div>
                      <div className="bg-cyan-600/10 p-10 rounded-[3rem] border border-cyan-500/20 shadow-inner group">
                        <div className="flex items-center justify-center gap-2 mb-2">
                           <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
                           <p className="text-4xl font-black text-cyan-400 uppercase">Genius</p>
                        </div>
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em]">Node Level</p>
                      </div>
                      <div className="bg-white/5 p-10 rounded-[3rem] border border-white/5 shadow-inner group hover:bg-white/10 transition-colors">
                        <p className="text-4xl font-black text-green-500">${currentUser.balance + 100}</p>
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em] mt-3">Total Nexus Funds</p>
                      </div>
                   </div>
                   
                   <div className="flex justify-center gap-8">
                      <button className="px-14 py-6 bg-white text-black font-black rounded-2xl hover:scale-105 transition-all text-xs uppercase tracking-[0.25em] shadow-2xl">Manage Protocol</button>
                      <button onClick={() => authService.logout()} className="px-14 py-6 bg-rose-600/10 text-rose-500 font-black rounded-2xl border border-rose-600/20 hover:bg-rose-500 hover:text-white transition-all text-xs uppercase tracking-[0.25em]">Terminate Session</button>
                   </div>
                </div>
             </div>
          </div>
        );
      default: return <div className="p-12 text-center text-gray-500 font-black tracking-[0.4em] animate-pulse uppercase">Syncing Protocol...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#010309] text-gray-100 selection:bg-cyan-500/50">
      <Navigation currentView={view} setView={setView} />
      
      <header className="fixed top-0 left-0 w-full glass-panel border-b border-white/5 h-20 flex items-center justify-between px-10 z-40 shadow-2xl">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3 px-6 py-3 bg-cyan-600/10 border border-cyan-500/20 rounded-xl">
             <div className="relative">
                <Globe className="w-5 h-5 text-cyan-400 animate-spin-slow" />
                <div className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full animate-pulse border-2 border-[#010309]"></div>
             </div>
             <span className="text-[10px] font-black text-white uppercase tracking-[0.3em] hidden lg:inline">AkinTech Nexus Global</span>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden lg:flex bg-white/5 border border-white/5 rounded-2xl px-8 py-3.5 items-center gap-4 w-96 transition-all focus-within:w-[450px] focus-within:bg-white/10">
            <Search className="w-5 h-5 text-gray-500" />
            <input type="text" placeholder="Access Protocol Hub..." className="bg-transparent border-none focus:outline-none text-xs w-full text-white font-medium" />
          </div>
          <button onClick={() => setView('profile')} className="w-12 h-12 rounded-2xl overflow-hidden ring-2 ring-white/10 hover:ring-cyan-500 transition-all shadow-xl">
            <img src={currentUser.avatar} className="w-full h-full object-cover" alt="Profile" />
          </button>
        </div>
      </header>

      <main className="pt-24 md:pl-20 lg:pl-64 min-h-screen">
        <div className="container mx-auto max-w-7xl px-8">{renderContent()}</div>
      </main>

      {showSupportModal && (
        <div className="fixed bottom-12 right-12 z-[100] animate-in slide-in-from-right-20 duration-1000">
           <div className="glass-panel border-cyan-500/50 rounded-[3rem] p-12 shadow-[0_0_120px_rgba(8,145,178,0.25)] max-w-sm relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-600 to-blue-600"></div>
             <button onClick={() => setShowSupportModal(false)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors"><X className="w-7 h-7" /></button>
             <div className="w-20 h-20 bg-cyan-600/20 rounded-[1.5rem] flex items-center justify-center mb-10 text-cyan-400 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-10 h-10" />
             </div>
             <h4 className="text-4xl font-black mb-4 tracking-tighter text-white">Project Lead</h4>
             <p className="text-sm text-gray-400 mb-10 leading-relaxed font-medium italic">"AkinTech represents the fusion of Liberian innovation and global engineering standards." — <span className="text-white font-black">Akin S. Sokpah</span></p>
             <div className="space-y-4 mb-10">
               <div className="flex justify-between p-6 bg-black/40 rounded-2xl border border-white/5 group-hover:border-cyan-500/40 transition-colors">
                  <span className="text-[10px] text-gray-500 font-black tracking-[0.3em] uppercase">M-Money</span> 
                  <span className="text-sm font-black text-cyan-400">+231889183557</span>
               </div>
             </div>
             <button onClick={() => { setView('support'); setShowSupportModal(false); }} className="w-full bg-cyan-600 text-white font-black py-6 rounded-2xl text-[10px] uppercase tracking-[0.4em] shadow-2xl hover:bg-cyan-500 transition-all active:scale-95">Support The Vision</button>
           </div>
        </div>
      )}
    </div>
  );
};

const AppWrapper: React.FC = () => (
  <Router>
    <App />
  </Router>
);

export default AppWrapper;

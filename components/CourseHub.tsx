
import React from 'react';
import { BookOpen, GraduationCap, MapPin, Star, Clock, Users, ArrowUpRight, CheckCircle, Award } from 'lucide-react';

const COURSES = [
  { 
    title: "Full-Stack Development (Liberia Focus)", 
    provider: "AkinTech Academy", 
    duration: "12 Weeks", 
    rating: 4.9, 
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600",
    tags: ["MERN", "AWS", "Vercel"]
  },
  { 
    title: "AI & Prompt Engineering", 
    provider: "Gemini Pro Nexus", 
    duration: "8 Weeks", 
    rating: 5.0, 
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=600",
    tags: ["LLM", "NLP", "AkinTech AI"]
  },
  { 
    title: "Cybersecurity & FRP Specialist", 
    provider: "Tech Vault Labs", 
    duration: "6 Weeks", 
    rating: 4.8, 
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600",
    tags: ["Network", "Mobile", "Bypass"]
  }
];

const SCHOLARSHIPS = [
  { 
    title: "AkinTech Liberian Excellence Grant", 
    location: "Monrovia / Remote", 
    amount: "Full Coverage + Laptop", 
    deadline: "Sept 15, 2025", 
    desc: "Exclusively for Liberian youth innovating in local tech sectors." 
  },
  { 
    title: "Global West African Innovation Fund", 
    location: "Regional", 
    amount: "$5,000 USD", 
    deadline: "Dec 01, 2025", 
    desc: "Supporting the next generation of engineers in ECOWAS." 
  },
  { 
    title: "STEM Women in Africa Tech", 
    location: "Global Remote", 
    amount: "75% Scholarship", 
    deadline: "Oct 20, 2025", 
    desc: "Empowering female architects in the global nexus." 
  }
];

const CourseHub: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4 space-y-24">
      {/* Courses Section */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-black text-[10px] uppercase tracking-[0.3em] mb-2">
               <BookOpen className="w-4 h-4" /> Global Learning
            </div>
            <h2 className="text-5xl font-black tracking-tighter uppercase text-white">Courses</h2>
            <p className="text-gray-500 text-lg mt-2">Master the future of engineering.</p>
          </div>
          <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all text-white">
            Access Academy <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COURSES.map((course, i) => (
            <div key={i} className="glass-panel rounded-[2.5rem] overflow-hidden border-white/5 hover:border-cyan-500/40 transition-all group flex flex-col shadow-2xl">
              <div className="h-56 relative overflow-hidden">
                <img src={course.image} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-xl text-[10px] font-black text-white uppercase tracking-widest border border-white/10">
                   {course.duration}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                   <div className="flex gap-1 text-cyan-400">
                      {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                   </div>
                   <span className="text-xs font-bold text-gray-500">{course.rating}</span>
                </div>
                <h3 className="text-2xl font-black mb-3 leading-tight text-white">{course.title}</h3>
                <p className="text-gray-500 text-sm mb-6 font-medium">{course.provider}</p>
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                   {course.tags.map(tag => (
                     <span key={tag} className="text-[9px] font-black text-cyan-400/80 border border-cyan-500/20 px-2 py-1 rounded-md uppercase tracking-widest">
                       {tag}
                     </span>
                   ))}
                </div>
                <button className="w-full bg-cyan-600 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-cyan-500 transition-all shadow-xl">Enroll Now</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Scholarships Section */}
      <section>
        <div className="flex items-center gap-2 text-rose-500 font-black text-[10px] uppercase tracking-[0.3em] mb-2">
           <Award className="w-4 h-4" /> Opportunity Hub
        </div>
        <h2 className="text-5xl font-black tracking-tighter uppercase text-white mb-12">Scholarships</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SCHOLARSHIPS.map((sch, i) => (
            <div key={i} className="glass-panel p-10 rounded-[3rem] border-white/5 hover:border-rose-500/30 transition-all group flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">
               <div className="absolute top-0 left-0 w-1 h-full bg-rose-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="w-20 h-20 bg-rose-600/10 rounded-3xl flex items-center justify-center text-rose-500 group-hover:bg-rose-600 group-hover:text-white transition-all shrink-0">
                  <GraduationCap className="w-10 h-10" />
               </div>
               <div className="flex-1">
                  <div className="flex justify-between items-start mb-4">
                     <h3 className="text-2xl font-black text-white leading-tight">{sch.title}</h3>
                     <span className="text-[10px] font-black text-rose-500 bg-rose-500/10 px-3 py-1 rounded-full uppercase tracking-widest">Global</span>
                  </div>
                  <p className="text-gray-500 text-sm font-medium leading-relaxed mb-6">{sch.desc}</p>
                  <div className="flex flex-wrap gap-x-8 gap-y-4 mb-8">
                     <div className="flex items-center gap-2 text-gray-400 text-xs font-bold">
                        <MapPin className="w-4 h-4 text-rose-500" /> {sch.location}
                     </div>
                     <div className="flex items-center gap-2 text-gray-400 text-xs font-bold">
                        <Clock className="w-4 h-4 text-rose-500" /> {sch.deadline}
                     </div>
                  </div>
                  <div className="flex justify-between items-center pt-6 border-t border-white/5">
                     <span className="text-2xl font-black text-white">{sch.amount}</span>
                     <button className="bg-white text-black px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all">Apply</button>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CourseHub;

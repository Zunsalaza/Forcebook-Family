import React, { ReactNode } from 'react';
import { motion } from 'motion/react';
import { PlayCircle, Calendar, Star, Ticket, Heart, ArrowRight, Video } from 'lucide-react';
import tomafoxMascot from './assets/images/tomafox_mascot_1779954319494.png';
import childhoodBg from './assets/images/childhood_memories_bg_1779956233533.png';

// Data Placeholders
const SERIES_DATA = [
  {
    title: "Enchanté",
    thaiTitle: "ใครคืออองชองเต",
    year: "2022",
    roles: "Akk & Theo",
    image: "https://i.ytimg.com/vi/7nBxV1IRIcg/maxresdefault.jpg",
    color: "from-orange-400 to-red-400"
  },
  {
    title: "A Boss and a Babe",
    thaiTitle: "ชอกะเชร์คู่กัน",
    year: "2023",
    roles: "Gun & Cher",
    image: "https://i.ytimg.com/vi/ddFvBD4kCy8/maxresdefault.jpg",
    color: "from-red-500 to-orange-500"
  },
  {
    title: "Only Friends",
    thaiTitle: "เพื่อนต้องห้าม",
    year: "2023",
    roles: "Top & Mew",
    image: "https://i.ytimg.com/vi/123sBHEqyc4/maxresdefault.jpg",
    color: "from-orange-600 to-red-600"
  },
  {
    title: "Perfect10 Liners",
    thaiTitle: "สายรหัสเทวดา",
    year: "2024",
    roles: "Arc & Arm",
    image: "https://i.ytimg.com/vi/cW9X4bXWmD8/maxresdefault.jpg",
    color: "from-red-600 to-orange-600"
  },
  {
    title: "Melody of Secrets",
    thaiTitle: "ความลับในบทเพลงที่บรรเลงไม่รู้จบ",
    year: "2025",
    roles: "Tankhun & Botpleng",
    image: "https://i.ytimg.com/vi/ouGVE645dXE/maxresdefault.jpg",
    color: "from-orange-500 to-red-500"
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-orange-200 selection:text-orange-900">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-display font-bold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
              ForceBook
            </span>
            <span className="text-xl font-display font-medium text-slate-400">Family</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-red-500 transition-colors">Profiles</a>
            <a href="#series" className="hover:text-orange-500 transition-colors">Series</a>
            <a href="#events" className="hover:text-red-500 transition-colors">LOL Fancon</a>
          </div>
          <button className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2.5 rounded-full font-medium hover:shadow-lg hover:shadow-orange-500/25 transition-all">
            Join TomaFox 🦊🍅
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-orange-100/50 to-red-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-red-100/40 to-transparent rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-6"
          >
             <img src={tomafoxMascot} alt="TomaFox" className="w-32 h-32 md:w-40 md:h-40 object-contain drop-shadow-xl hover:scale-110 transition-transform duration-300" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border border-orange-100 text-orange-600 font-medium text-sm mb-8"
          >
            <Heart className="w-4 h-4" />
            <span>Welcome Home, TomaFox</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-black tracking-tight text-slate-900 mb-6"
          >
            Force <span className="text-slate-300">&</span> Book
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-slate-500 mb-12 leading-relaxed"
          >
            The official portal for Jiratchapong Srisang (Force) and Kasidet Plookphol (Book). 
            Exploring their journey, filmography, and celebrating with the TomaFox community.
          </motion.p>
        </div>
      </section>

      {/* Profiles Section */}
      <section id="about" className="py-24 bg-white relative z-10 overflow-hidden">
        {/* Childhood Memory Background */}
        <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center -z-10 mix-blend-multiply">
          <img src={childhoodBg} alt="" className="w-full h-full object-cover sm:object-contain scale-125 md:scale-100 opacity-60" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            
            {/* Force Profile */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="group relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-slate-100 relative mb-8">
                {/* Placeholder Image using Unsplash */}
                <img 
                  src="https://static.tvmaze.com/uploads/images/original_untouched/545/1364670.jpg" 
                  alt="Force Jiratchapong" 
                  className="object-cover w-full h-full object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 text-orange-400 mb-2">
                    <span className="text-2xl">🦊</span>
                    <span className="font-medium tracking-wider uppercase text-sm">Force</span>
                  </div>
                </div>
              </div>
              <h2 className="text-3xl font-display font-bold mb-2">Jiratchapong Srisang</h2>
              <p className="text-slate-500 mb-6 leading-relaxed">
                Actor under GMMTV. Known for his powerful screen presence and charismatic roles portraying complex characters.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-orange-600 font-medium hover:gap-3 transition-all">
                IG: @fforce_ <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Book Profile */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="group relative md:mt-24"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-slate-100 relative mb-8">
                {/* Placeholder Image using Unsplash */}
                <img 
                  src="https://static.tvmaze.com/uploads/images/original_untouched/545/1364644.jpg" 
                  alt="Book Kasidet" 
                  className="object-cover w-full h-full object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 text-red-400 mb-2">
                    <span className="text-2xl">🍅</span>
                    <span className="font-medium tracking-wider uppercase text-sm">Book</span>
                  </div>
                </div>
              </div>
              <h2 className="text-3xl font-display font-bold mb-2">Kasidet Plookphol</h2>
              <p className="text-slate-500 mb-6 leading-relaxed">
                Actor and singer under GMMTV. Captivating audiences with nuanced, emotive performances and a sweet, lively energy.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-red-600 font-medium hover:gap-3 transition-all">
                IG: @kasibook_ <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Series Showcase */}
      <section id="series" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">Filmography</h2>
              <p className="text-slate-500 max-w-xl text-lg">
                Discover the iconic series that brought Force and Book to screens worldwide, from their debut to their latest hits.
              </p>
            </div>
            <a href="#" className="hidden md:inline-flex items-center gap-2 text-slate-900 font-medium hover:text-red-500 transition-colors">
              View all works <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {SERIES_DATA.map((series, index) => (
              <motion.div 
                key={series.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6 shadow-sm group-hover:shadow-xl group-hover:shadow-red-500/10 transition-all duration-500">
                  <img src={series.image} alt={series.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${series.color} opacity-0 group-hover:opacity-80 mix-blend-multiply transition-opacity duration-500`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                    {series.year}
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div>
                      <p className="text-white/80 font-medium text-sm mb-1">{series.roles}</p>
                      <h3 className="text-white font-display font-bold text-xl leading-tight">{series.title}</h3>
                      <p className="text-white/60 text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{series.thaiTitle}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white text-orange-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      <PlayCircle className="w-5 h-5 fill-current" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events / LOL Fancon */}
      <section id="events" className="py-32 relative overflow-hidden bg-white">
        <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center -z-10 mix-blend-multiply">
          <img src="https://i.ytimg.com/vi/QORNla7u-k0/maxresdefault.jpg" alt="" className="w-full h-full object-cover blur-sm" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-white via-red-50/80 to-orange-50/80 pointer-events-none -z-10" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-gradient-to-br from-red-600 to-orange-500 rounded-[2.5rem] p-8 md:p-16 lg:p-20 overflow-hidden relative shadow-2xl shadow-red-500/20 text-white flex flex-col md:flex-row items-center justify-between gap-12">
            
            {/* Decals background */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-black/10 rounded-full blur-3xl" />

            <div className="relative z-10 basis-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white font-medium text-sm mb-8">
                <Star className="w-4 h-4 text-orange-200" />
                <span>Featured Event</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black mb-6 leading-tight">
                Love Out Loud <br />
                <span className="text-orange-200">Fan Fest</span>
              </h2>
              <p className="text-white/80 text-lg mb-10 max-w-lg leading-relaxed">
                Join the ultimate celebration. Experience live performances, exclusive moments, and the unmatched energy of the LOL Fancon alongside the entire TomaFox family.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <button className="bg-white text-red-600 px-8 py-4 rounded-full font-bold hover:shadow-xl transition-all flex items-center gap-2">
                  <Ticket className="w-5 h-5" />
                  Get Tickets
                </button>
                <button className="bg-black/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-medium hover:bg-black/30 transition-all flex items-center gap-2">
                  <Video className="w-5 h-5" />
                  Watch Highlights
                </button>
              </div>
            </div>

            <div className="relative z-10 basis-1/2 w-full">
              {/* Event Visual Placeholder */}
              <div className="group aspect-video md:aspect-square lg:aspect-video rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 overflow-hidden relative shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 cursor-pointer">
                <img 
                  src="https://i.ytimg.com/vi/qs8OwAiBi50/maxresdefault.jpg" 
                  alt="LOL Fan Fest 2026 HEART RACE" 
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 to-transparent pointer-events-none" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                   <div className="w-16 h-16 rounded-full bg-red-600/90 text-white flex items-center justify-center mb-4">
                     <PlayCircle className="w-8 h-8 fill-current" />
                   </div>
                </div>
              </div>
            </div>

          </div>
          
          {/* Fan Cams / Highlights */}
          <div className="mt-20">
            <div className="flex flex-col items-center mb-10 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100/50 backdrop-blur-sm text-red-900 font-medium text-sm mb-4">
                <Video className="w-4 h-4 text-red-600" />
                <span>Concert Highlights</span>
              </div>
              <h3 className="text-3xl font-display font-semibold text-slate-900">
                Force & Book: <span className="text-red-600">LOL 2026 Focus Videos</span>
              </h3>
              <p className="text-slate-500 mt-2">Fan cams and behind-the-scenes glimpses (Shared from X & YouTube)</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="aspect-video rounded-3xl overflow-hidden bg-slate-900 shadow-xl border-4 border-white/50 relative group">
                <iframe width="100%" height="100%" src="https://www.youtube.com/embed/9mcBrs6s1O8" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="absolute inset-0"></iframe>
              </div>
              <div className="aspect-video rounded-3xl overflow-hidden bg-slate-900 shadow-xl border-4 border-white/50 relative group">
                <iframe width="100%" height="100%" src="https://www.youtube.com/embed/X41Cmo7rJ-M" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="absolute inset-0"></iframe>
              </div>
              <div className="aspect-video rounded-3xl overflow-hidden bg-slate-900 shadow-xl border-4 border-white/50 relative group">
                <iframe width="100%" height="100%" src="https://www.youtube.com/embed/NDRud7FXfEk" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="absolute inset-0"></iframe>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-100 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="flex items-center gap-2 text-xl font-display font-bold">
              <span className="text-slate-900">ForceBook</span>
              <span className="text-orange-500">Family</span>
            </div>
            <p className="text-slate-500 text-sm flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by the TomaFox community.
            </p>
            <div className="pt-4 flex flex-col items-center gap-2">
              <img src={tomafoxMascot} alt="TomaFox Mascot" className="w-24 h-24 object-contain" />
              <div className="flex items-center gap-4 text-2xl pt-2">
                <span>🦊</span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                <span>🍅</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}


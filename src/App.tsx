import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Gift, Heart, Stars, PartyPopper, Cake, Camera, Map, MessageCircle, Sparkles as SparklesIcon } from 'lucide-react';

// --- Components ---

const Sparkles = () => {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 3 + 2,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bg-white rounded-full opacity-40"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
            y: [0, -20, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

const Balloon = ({ color, delay, left }: { color: string; delay: number; left: string }) => (
  <motion.div
    className="absolute bottom-[-100px] pointer-events-none"
    style={{ left }}
    initial={{ y: 0 }}
    animate={{ y: -1200, rotate: [0, 10, -10, 0] }}
    transition={{
      duration: 15,
      delay,
      repeat: Infinity,
      ease: "linear",
    }}
  >
    <div className={`w-16 h-20 rounded-t-full rounded-b-3xl relative`} style={{ backgroundColor: color }}>
      <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2 h-2 bg-inherit rotate-45" />
      <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 w-0.5 h-10 bg-slate-400/30" />
    </div>
  </motion.div>
);

interface StorySectionProps {
  title: string;
  caption: string;
  image: string;
  icon: any;
  index: number;
  key?: number | string;
}

const StorySection = ({ 
  title, 
  caption, 
  image, 
  icon: Icon, 
  index 
}: StorySectionProps) => {
  return (
    <motion.section 
      className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div 
          className={`order-2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}
          initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-white/50 shadow-sm">
              <Icon className="w-8 h-8 text-birthday-purple" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">{title}</h2>
          </div>
          <p className="text-xl text-slate-600 leading-relaxed font-medium">
            {caption}
          </p>
        </motion.div>
        
        <motion.div 
          className={`order-1 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'} relative`}
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-birthday-pink to-birthday-purple rounded-[2rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-500" />
            <img 
              src={image} 
              alt={title} 
              className="relative rounded-[2rem] shadow-2xl border-8 border-white w-full aspect-square object-cover transform group-hover:rotate-2 transition duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

const GiftBox = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center py-20 bg-gradient-to-b from-transparent to-birthday-blue/10">
      <h2 className="text-4xl font-bold mb-12 text-slate-800 text-center px-4">
        Wait... I have a surprise for you! 🎁
      </h2>
      
      <div className="relative cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <AnimatePresence>
          {!isOpen ? (
            <motion.div
              key="closed"
              className="relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ rotate: [0, -2, 2, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <div className="w-48 h-48 bg-birthday-pink rounded-xl shadow-xl relative overflow-hidden">
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-birthday-yellow shadow-inner" />
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-8 bg-birthday-yellow shadow-inner" />
              </div>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-24 h-12 bg-birthday-yellow rounded-full shadow-md flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-white/30" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass p-8 rounded-3xl max-w-md text-center shadow-2xl border-4 border-birthday-pink"
            >
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }} 
                transition={{ repeat: Infinity, duration: 1 }}
                className="inline-block mb-4"
              >
                <Heart className="w-16 h-16 text-birthday-pink fill-birthday-pink" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-4 text-slate-800">To My Best Friend,</h3>
              <p className="text-lg text-slate-700 leading-relaxed italic">
                "Thank you for being the person who knows all my jokes but still laughs at them. 
                You're the sunshine on my cloudy days and the best travel buddy I could ever ask for. 
                May your day be as magical as you are!"
              </p>
              <button 
                onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
                className="mt-6 px-6 py-2 bg-birthday-pink text-white rounded-full font-bold hover:bg-birthday-orange transition"
              >
                Close with Love
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        
        {isOpen && (
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full"
                style={{ 
                  backgroundColor: ['#ff85a2', '#9b5de5', '#00bbf9', '#fee440'][i % 4],
                  left: '50%',
                  top: '50%'
                }}
                animate={{
                  x: (Math.random() - 0.5) * 400,
                  y: (Math.random() - 0.5) * 400,
                  opacity: [1, 0],
                  scale: [1, 0]
                }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const BirthdayCake = () => {
  const [isBlown, setIsBlown] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleBlow = () => {
    setIsBlown(true);
    setTimeout(() => setShowCelebration(true), 500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-t from-birthday-purple/20 to-transparent p-8">
      <motion.div 
        className="relative mb-12 flex flex-col items-center"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
      >
        {/* Cake Layers */}
        <div className="w-64 h-24 bg-birthday-pink rounded-t-3xl shadow-lg relative z-10">
          <div className="absolute top-0 inset-x-0 h-4 bg-white/20 rounded-t-3xl" />
        </div>
        <div className="w-72 h-24 bg-birthday-purple rounded-t-3xl shadow-lg -mt-4 relative z-0">
          <div className="absolute top-0 inset-x-0 h-4 bg-white/10 rounded-t-3xl" />
        </div>
        
        {/* Candles */}
        <div className="absolute -top-12 inset-x-0 flex justify-around px-12">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-3 h-12 bg-birthday-yellow rounded-full relative">
              {!isBlown && (
                <motion.div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-6 bg-orange-400 rounded-full blur-[2px]"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ repeat: Infinity, duration: 0.5 }}
                />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {!isBlown ? (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleBlow}
          className="px-8 py-4 bg-birthday-purple text-white rounded-full text-xl font-bold shadow-xl flex items-center gap-2 hover:bg-birthday-pink transition-colors"
        >
          <SparklesIcon className="w-6 h-6" />
          Blow the Candles!
        </motion.button>
      ) : (
        <AnimatePresence>
          {showCelebration && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <h2 className="text-5xl md:text-7xl font-script text-birthday-pink mb-6 text-glow">
                Happy Birthday!
              </h2>
              <p className="text-2xl text-slate-700 font-medium max-w-lg mx-auto">
                You make life brighter, my friend! ❤️
              </p>
              
              <div className="fixed inset-0 pointer-events-none">
                {Array.from({ length: 100 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full"
                    style={{ 
                      backgroundColor: ['#ff85a2', '#9b5de5', '#00bbf9', '#fee440', '#f15bb5'][i % 5],
                      left: `${Math.random() * 100}%`,
                      top: '100%'
                    }}
                    animate={{
                      y: -1000,
                      x: (Math.random() - 0.5) * 200,
                      rotate: 360,
                      opacity: [1, 1, 0]
                    }}
                    transition={{ 
                      duration: Math.random() * 3 + 2, 
                      delay: Math.random() * 2,
                      ease: "easeOut" 
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const storySections = [
    {
      title: "The Best Travel Buddy",
      caption: "From getting lost in new cities to finding the perfect hidden cafes, every mile with you is an adventure I'll cherish forever.",
      image: "https://picsum.photos/seed/travel-anime/800/800",
      icon: Map
    },
    {
      title: "Endless Laughter",
      caption: "Remember that time we couldn't stop laughing at absolutely nothing? Those are the moments that make our friendship so special.",
      image: "https://picsum.photos/seed/laugh-anime/800/800",
      icon: MessageCircle
    },
    {
      title: "Gaming Nights",
      caption: "Whether we're winning or losing (mostly losing!), the late-night gaming sessions and friendly rivalries are the highlight of my week.",
      image: "https://picsum.photos/seed/gaming-anime/800/800",
      icon: PartyPopper
    },
    {
      title: "Capturing Memories",
      caption: "A thousand photos and a million memories. Here's to adding many more beautiful snapshots to our friendship album!",
      image: "https://picsum.photos/seed/photo-anime/800/800",
      icon: Camera
    }
  ];

  return (
    <div className="relative min-h-screen selection:bg-birthday-pink/30">
      <Sparkles />
      
      {/* Floating Balloons Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Balloon color="#ff85a2" delay={0} left="10%" />
        <Balloon color="#9b5de5" delay={2} left="30%" />
        <Balloon color="#00bbf9" delay={5} left="60%" />
        <Balloon color="#fee440" delay={1} left="85%" />
        <Balloon color="#f15bb5" delay={4} left="45%" />
      </div>

      {/* Hero Section */}
      <motion.header 
        className="h-screen flex flex-col items-center justify-center text-center p-6 relative overflow-hidden"
        style={{ y: backgroundY }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="z-10"
        >
          <div className="relative inline-block mb-8">
            <div className="absolute -inset-4 bg-birthday-pink rounded-full blur-2xl opacity-30 animate-pulse" />
            <img 
              src="https://picsum.photos/seed/birthday-friend/400/400" 
              alt="Friend Illustration" 
              className="w-48 h-48 md:w-64 md:h-64 rounded-full border-8 border-white shadow-2xl relative z-10 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-4 text-slate-800 tracking-tight"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Happy Birthday to My <br />
            <span className="text-birthday-pink font-script text-glow">Amazing Friend! 🎉</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-slate-600 max-w-2xl mx-auto font-medium"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Today is all about celebrating you and the incredible person you are. 
            Scroll down to see our journey!
          </motion.p>
        </motion.div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-slate-400 rounded-full" />
          </div>
        </motion.div>
      </motion.header>

      {/* Story Sections */}
      <main className="relative z-10">
        {storySections.map((section, idx) => (
          <StorySection 
            key={idx} 
            title={section.title}
            caption={section.caption}
            image={section.image}
            icon={section.icon}
            index={idx} 
          />
        ))}
        
        <GiftBox />
        
        <BirthdayCake />
      </main>

      {/* Footer */}
      <footer className="py-12 text-center text-slate-500 relative z-10 bg-white/50 backdrop-blur-sm">
        <p className="flex items-center justify-center gap-2 font-medium">
          Made with <Heart className="w-4 h-4 text-birthday-pink fill-birthday-pink" /> for a special friend
        </p>
        <p className="text-sm mt-2">© 2026 Birthday Adventure</p>
      </footer>
    </div>
  );
}

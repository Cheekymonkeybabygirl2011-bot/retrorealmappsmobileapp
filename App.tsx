import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Gamepad2, Users, User, ChevronRight, Star, Play, MessageCircle, Send, Music, Camera, Sparkles, X, Volume2, VolumeX } from 'lucide-react';

// Glitter Particle Component
const GlitterParticle = ({ x, y }: { x: number; y: number }) => {
  const colors = ['#FF69B4', '#00CED1', '#FFD700', '#FF69B4', '#00FFFF'];
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    angle: (i * 30) * (Math.PI / 180),
    color: colors[i % colors.length],
    size: Math.random() * 6 + 3,
    delay: Math.random() * 0.1
  }));

  return (
    <div className="fixed pointer-events-none z-50" style={{ left: x, top: y }}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            left: -p.size / 2,
            top: -p.size / 2,
          }}
          initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          animate={{
            opacity: 0,
            scale: 0,
            x: Math.cos(p.angle) * 40,
            y: Math.sin(p.angle) * 40,
          }}
          transition={{ duration: 0.6, delay: p.delay, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
};

// Sound Effects Hook
const useSoundEffects = (enabled: boolean) => {
  const audioContextRef = useRef<AudioContext | null>(null);

  const getContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  };

  const playClick = useCallback(() => {
    if (!enabled) return;
    try {
      const ctx = getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {}
  }, [enabled]);

  const playNavigate = useCallback(() => {
    if (!enabled) return;
    try {
      const ctx = getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'square';
      osc.frequency.setValueAtTime(523, ctx.currentTime);
      osc.frequency.setValueAtTime(659, ctx.currentTime + 0.05);
      osc.frequency.setValueAtTime(784, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}
  }, [enabled]);

  const playSuccess = useCallback(() => {
    if (!enabled) return;
    try {
      const ctx = getContext();
      [523, 659, 784, 1047].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
        gain.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.08 + 0.15);
        osc.start(ctx.currentTime + i * 0.08);
        osc.stop(ctx.currentTime + i * 0.08 + 0.15);
      });
    } catch (e) {}
  }, [enabled]);

  return { playClick, playNavigate, playSuccess };
};

// Glitter Button Component
const GlitterButton = ({ children, onClick, className = '', variant = 'primary' }: any) => {
  const baseClasses = "relative overflow-hidden font-bold rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 cursor-pointer";
  const variants = {
    primary: "bg-gradient-to-r from-pink-500 to-pink-400 text-white shadow-lg shadow-pink-300/50 border-2 border-pink-300",
    secondary: "bg-gradient-to-r from-cyan-400 to-teal-400 text-white shadow-lg shadow-cyan-300/50 border-2 border-cyan-300",
    outline: "bg-white text-pink-500 border-2 border-pink-400 shadow-md"
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variants[variant as keyof typeof variants]} ${className}`}
    >
      <div className="absolute inset-0 opacity-0 hover:opacity-30 transition-opacity bg-gradient-to-r from-white via-transparent to-white" />
      <div className="relative z-10">{children}</div>
    </button>
  );
};

// Flash Games Data
const flashGames = [
  { id: 1, name: 'Club Penguin', icon: '🐧', rating: 4.8, plays: '2.4M', color: 'from-sky-400 to-blue-500', category: 'MMO' },
  { id: 2, name: 'Neopets', icon: '🦄', rating: 4.6, plays: '1.8M', color: 'from-green-400 to-emerald-500', category: 'Pets' },
  { id: 3, name: 'Friv Games', icon: '🎮', rating: 4.5, plays: '3.1M', color: 'from-orange-400 to-red-500', category: 'Arcade' },
  { id: 4, name: 'Dress Up Queen', icon: '👗', rating: 4.9, plays: '5.2M', color: 'from-pink-400 to-rose-500', category: 'Fashion' },
  { id: 5, name: 'Cooking Mama', icon: '👩‍🍳', rating: 4.7, plays: '2.8M', color: 'from-amber-400 to-orange-500', category: 'Cooking' },
  { id: 6, name: 'Poptropica', icon: '🏝️', rating: 4.4, plays: '1.5M', color: 'from-teal-400 to-cyan-500', category: 'Adventure' },
  { id: 7, name: 'Moshi Monsters', icon: '👾', rating: 4.6, plays: '2.1M', color: 'from-purple-400 to-pink-500', category: 'Pets' },
  { id: 8, name: 'Run 2', icon: '🏃', rating: 4.3, plays: '4.0M', color: 'from-indigo-400 to-blue-500', category: 'Action' },
];

// Habbo Room Data
const habboRooms = [
  { id: 1, name: '✨ Pink Palace ✨', users: 234, icon: '🏰', theme: 'pink' },
  { id: 2, name: '🌊 Beach Party 🌊', users: 567, icon: '🏖️', theme: 'cyan' },
  { id: 3, name: '🎵 Music Lounge 🎵', users: 189, icon: '🎤', theme: 'purple' },
  { id: 4, name: '🛍️ Shopping Mall 🛍️', users: 432, icon: '🏬', theme: 'pink' },
  { id: 5, name: '🎮 Game Arcade 🎮', users: 321, icon: '🕹️', theme: 'cyan' },
];

const habboUsers = [
  { name: 'xXPrincessKatieXx', motto: '~*~LiVe LaUgH LoVe~*~', status: '💖' },
  { name: 'CoolDude2011', motto: 'YOLO ✌️', status: '😎' },
  { name: 'BubbleGumQueen', motto: '✨Too cute to handle✨', status: '🎀' },
  { name: 'SkaterBoy99', motto: 'Live fast, die young 🛹', status: '🔥' },
  { name: 'SparkleAngel', motto: '*~*Angelic*~*', status: '👼' },
];

// App Component
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [glitterPositions, setGlitterPositions] = useState<{ id: number; x: number; y: number }[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedGame, setSelectedGame] = useState<typeof flashGames[0] | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<typeof habboRooms[0] | null>(null);
  const [messages, setMessages] = useState<{ user: string; text: string; isMe?: boolean }[]>([
    { user: 'xXPrincessKatieXx', text: 'Hey everyone!! 💕💕' },
    { user: 'CoolDude2011', text: 'wassup princess ;)' },
    { user: 'BubbleGumQueen', text: 'This room is sooo cute!! ✨' },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [profile, setProfile] = useState({
    name: 'MyUsername',
    status: '~*~Currently Online~*~',
    bio: 'Music is my life 🎵\\nI love my friends 💕\\n✌️PEACE✌️',
    mood: '💖',
    song: 'Britney Spears - Toxic',
    age: 16,
    location: 'California ♥'
  });
  const [top8] = useState([
    'BFF4ever', 'DanceQueen', 'MusicLover', 'CoolKid99',
    'PartyAnimal', 'StarGazer', 'Dreamer', 'Sunshine'
  ]);
  const [gamePlaying, setGamePlaying] = useState(false);
  const [gameScore, setGameScore] = useState(0);

  const { playClick, playNavigate, playSuccess } = useSoundEffects(soundEnabled);

  const handleGlitterClick = (e: React.MouseEvent) => {
    const id = Date.now();
    setGlitterPositions(prev => [...prev, { id, x: e.clientX, y: e.clientY }]);
    playClick();
    setTimeout(() => {
      setGlitterPositions(prev => prev.filter(p => p.id !== id));
    }, 800);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    playNavigate();
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      setMessages(prev => [...prev, { user: profile.name, text: newMessage, isMe: true }]);
      setNewMessage('');
      playSuccess();
      setTimeout(() => {
        const responses = [
          { user: 'xXPrincessKatieXx', text: 'OMG so true!! 💕' },
          { user: 'CoolDude2011', text: 'haha nice 😎' },
          { user: 'BubbleGumQueen', text: '✨✨✨' },
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        setMessages(prev => [...prev, randomResponse]);
      }, 1500);
    }
  };

  // Star background animation
  const stars = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 3,
    duration: Math.random() * 2 + 2
  }));

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-cyan-200 max-w-md mx-auto relative overflow-hidden"
      onClick={handleGlitterClick}
    >
      {/* Animated Stars Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {stars.map(star => (
          <motion.div
            key={star.id}
            className="absolute text-pink-300 opacity-40"
            style={{ left: `${star.left}%`, top: `${star.top}%`, fontSize: star.size * 3 }}
            animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.2, 1] }}
            transition={{ duration: star.duration, delay: star.delay, repeat: Infinity }}
          >
            ✦
          </motion.div>
        ))}
      </div>

      {/* Glitter Effects */}
      {glitterPositions.map(pos => (
        <GlitterParticle key={pos.id} x={pos.x} y={pos.y} />
      ))}

      {/* Header */}
      <header className="relative z-10 bg-gradient-to-r from-pink-500 via-pink-400 to-rose-400 p-4 shadow-lg border-b-4 border-pink-600">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-300" />
            <h1 className="text-xl font-black text-white drop-shadow-lg tracking-wide" style={{ textShadow: '2px 2px 0 #db2777' }}>
              RetroRealm Apps
            </h1>
            <Sparkles className="w-6 h-6 text-yellow-300" />
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setSoundEnabled(!soundEnabled); playClick(); }}
            className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5 text-white" /> : <VolumeX className="w-5 h-5 text-white/60" />}
          </button>
        </div>
        <p className="text-xs text-pink-100 text-center mt-1 font-medium">
          ✨ Your favorite 2011 vibes, all in one place! ✨
        </p>
      </header>

      {/* Main Content */}
      <main className="relative z-10 p-4 pb-24 overflow-y-auto" style={{ height: 'calc(100vh - 140px)' }}>
        <AnimatePresence mode="wait">
          
          {/* HOME TAB */}
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Welcome Card */}
              <div className="bg-white/80 backdrop-blur rounded-2xl p-4 mb-4 border-4 border-pink-300 shadow-xl">
                <div className="text-center">
                  <h2 className="text-lg font-black text-pink-600 mb-2">
                    💕 Welcome Back, Bestie! 💕
                  </h2>
                  <p className="text-sm text-gray-600">
                    What are you feeling today?
                  </p>
                </div>
              </div>

              {/* Quick Access */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <button
                  onClick={(e) => { e.stopPropagation(); handleTabChange('games'); }}
                  className="bg-gradient-to-br from-pink-400 to-rose-500 p-4 rounded-2xl border-4 border-pink-300 shadow-lg hover:shadow-xl transition-all"
                >
                  <Gamepad2 className="w-10 h-10 text-white mx-auto mb-2" />
                  <p className="text-white font-bold text-sm">Flash Games</p>
                  <p className="text-pink-100 text-xs">🎮 Play Now!</p>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleTabChange('habbo'); }}
                  className="bg-gradient-to-br from-cyan-400 to-teal-500 p-4 rounded-2xl border-4 border-cyan-300 shadow-lg hover:shadow-xl transition-all"
                >
                  <Users className="w-10 h-10 text-white mx-auto mb-2" />
                  <p className="text-white font-bold text-sm">Habbo Hotel</p>
                  <p className="text-cyan-100 text-xs">🏨 Chat Now!</p>
                </button>
              </div>

              {/* Featured */}
              <div className="bg-white/80 backdrop-blur rounded-2xl p-4 border-4 border-cyan-300 shadow-xl mb-4">
                <h3 className="font-black text-cyan-600 mb-3 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  Featured This Week
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                </h3>
                <div className="bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 rounded-xl p-4 relative overflow-hidden">
                  <div className="absolute top-2 right-2 bg-yellow-400 text-pink-800 text-xs font-black px-2 py-1 rounded-full animate-pulse">
                    ✨ NEW! ✨
                  </div>
                  <p className="text-white font-black text-lg">💖 Retro Flash Fridays! 💖</p>
                  <p className="text-pink-100 text-sm mt-1">All your favorite childhood games are back! Play Club Penguin, Neopets, and more! 🎮</p>
                  <GlitterButton
                    variant="secondary"
                    onClick={(e: any) => { e.stopPropagation(); handleTabChange('games'); }}
                    className="mt-3 text-sm px-4 py-2"
                  >
                    Check It Out →
                  </GlitterButton>
                </div>
              </div>

              {/* Trending Now */}
              <div className="bg-white/80 backdrop-blur rounded-2xl p-4 border-4 border-pink-300 shadow-xl">
                <h3 className="font-black text-pink-600 mb-3">🔥 Trending Now 🔥</h3>
                <div className="space-y-2">
                  {[
                    { icon: '🎵', text: 'Listening to Britney Spears', color: 'bg-pink-100' },
                    { icon: '💃', text: 'Playing Dress Up Games', color: 'bg-cyan-100' },
                    { icon: '💬', text: 'Chatting in Habbo Hotel', color: 'bg-pink-100' },
                  ].map((item, i) => (
                    <div key={i} className={`${item.color} rounded-xl p-3 flex items-center gap-3`}>
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-sm font-medium text-gray-700">{item.text}</span>
                      <ChevronRight className="w-4 h-4 text-pink-400 ml-auto" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* GAMES TAB */}
          {activeTab === 'games' && (
            <motion.div
              key="games"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {selectedGame ? (
                <div className="bg-white/90 backdrop-blur rounded-2xl border-4 border-pink-300 shadow-xl overflow-hidden">
                  {/* Game Header */}
                  <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{selectedGame.icon}</span>
                      <div>
                        <h2 className="text-white font-black text-lg">{selectedGame.name}</h2>
                        <p className="text-pink-100 text-sm">{selectedGame.plays} plays</p>
                      </div>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedGame(null); playNavigate(); }}
                      className="p-2 bg-white/20 rounded-full hover:bg-white/30"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>
                  </div>

                  {/* Game Area */}
                  <div className="p-4">
                    {!gamePlaying ? (
                      <div className="text-center py-8">
                        <div className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-br ${selectedGame.color} flex items-center justify-center mb-4 shadow-lg`}>
                          <span className="text-6xl">{selectedGame.icon}</span>
                        </div>
                        <h3 className="text-xl font-black text-gray-800 mb-2">Ready to Play?</h3>
                        <p className="text-gray-500 text-sm mb-4">Click the button below to start the game!</p>
                        <div className="flex items-center justify-center gap-1 mb-4">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-5 h-5 ${i < Math.floor(selectedGame.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                          ))}
                          <span className="text-sm text-gray-600 ml-2">{selectedGame.rating}/5.0</span>
                        </div>
                        <GlitterButton
                          onClick={(e: any) => { e.stopPropagation(); setGamePlaying(true); setGameScore(0); playSuccess(); }}
                          className="px-8 py-3 text-lg"
                        >
                          <Play className="w-5 h-5 inline mr-2" />
                          START GAME
                        </GlitterButton>
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className={`bg-gradient-to-br ${selectedGame.color} rounded-2xl p-6 mb-4 relative`}>
                          {/* Simple click game */}
                          <div className="bg-white/90 rounded-xl p-4">
                            <p className="text-sm text-gray-500 mb-2">Click the button as fast as you can!</p>
                            <p className="text-4xl font-black text-pink-500 mb-4">{gameScore}</p>
                            <motion.button
                              whileTap={{ scale: 0.9 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                setGameScore(prev => prev + 1);
                                playClick();
                              }}
                              className={`w-24 h-24 rounded-full bg-gradient-to-br ${selectedGame.color} shadow-lg hover:shadow-xl transition-shadow text-4xl`}
                            >
                              {selectedGame.icon}
                            </motion.button>
                            <p className="text-xs text-gray-400 mt-3">Keep clicking to score points!</p>
                          </div>
                        </div>
                        <div className="flex gap-2 justify-center">
                          <GlitterButton
                            variant="secondary"
                            onClick={(e: any) => { e.stopPropagation(); setGameScore(0); playClick(); }}
                            className="px-4 py-2"
                          >
                            Reset Score
                          </GlitterButton>
                          <GlitterButton
                            variant="outline"
                            onClick={(e: any) => { e.stopPropagation(); setGamePlaying(false); playNavigate(); }}
                            className="px-4 py-2"
                          >
                            Exit Game
                          </GlitterButton>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <div className="bg-white/80 backdrop-blur rounded-2xl p-4 mb-4 border-4 border-cyan-300 shadow-xl">
                    <h2 className="text-lg font-black text-cyan-600 flex items-center gap-2">
                      <Gamepad2 className="w-6 h-6" />
                      Flash Game Emulator
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Powered by ✨ Retro Flash Player ✨</p>
                  </div>

                  {/* Categories */}
                  <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                    {['All', 'Fashion', 'Pets', 'Arcade', 'Adventure', 'Cooking'].map(cat => (
                      <button
                        key={cat}
                        onClick={(e) => e.stopPropagation()}
                        className="px-4 py-2 bg-white/80 border-2 border-pink-300 rounded-full text-sm font-medium text-pink-600 whitespace-nowrap hover:bg-pink-100 transition-colors"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Games Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {flashGames.map(game => (
                      <button
                        key={game.id}
                        onClick={(e) => { e.stopPropagation(); setSelectedGame(game); playNavigate(); }}
                        className="bg-white/90 backdrop-blur rounded-2xl p-4 border-4 border-pink-200 hover:border-pink-400 shadow-lg hover:shadow-xl transition-all text-left group"
                      >
                        <div className={`w-16 h-16 mx-auto rounded-xl bg-gradient-to-br ${game.color} flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform`}>
                          <span className="text-3xl">{game.icon}</span>
                        </div>
                        <h3 className="font-black text-gray-800 text-sm text-center truncate">{game.name}</h3>
                        <p className="text-xs text-gray-400 text-center">{game.category}</p>
                        <div className="flex items-center justify-center gap-1 mt-2">
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                          <span className="text-xs text-gray-500">{game.rating} • {game.plays}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* HABBO TAB */}
          {activeTab === 'habbo' && (
            <motion.div
              key="habbo"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {selectedRoom ? (
                <div className="bg-white/90 backdrop-blur rounded-2xl border-4 border-cyan-300 shadow-xl overflow-hidden">
                  {/* Room Header */}
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-500 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{selectedRoom.icon}</span>
                      <div>
                        <h2 className="text-white font-black">{selectedRoom.name}</h2>
                        <p className="text-cyan-100 text-sm">👥 {selectedRoom.users} users online</p>
                      </div>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedRoom(null); playNavigate(); }}
                      className="p-2 bg-white/20 rounded-full hover:bg-white/30"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>
                  </div>

                  {/* Room Visualization */}
                  <div className={`p-4 ${selectedRoom.theme === 'pink' ? 'bg-gradient-to-b from-pink-100 to-pink-200' : 'bg-gradient-to-b from-cyan-100 to-cyan-200'}`}>
                    <div className="bg-white/60 rounded-xl p-4 min-h-32 relative">
                      {/* Habbo avatars representation */}
                      <div className="flex justify-center gap-1 mb-4">
                        {['👧', '👦', '👩', '🧑', '👨'].map((avatar, i) => (
                          <motion.div
                            key={i}
                            className="text-3xl"
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
                          >
                            {avatar}
                          </motion.div>
                        ))}
                      </div>
                      <div className="flex justify-center gap-2">
                        {['🪴', '🛋️', '💡', '🪑', '🎨'].map((item, i) => (
                          <span key={i} className="text-2xl opacity-70">{item}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Chat */}
                  <div className="p-4">
                    <h3 className="font-black text-pink-600 mb-3 flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Chat Room
                    </h3>
                    <div className="bg-gray-100 rounded-xl p-3 mb-3 max-h-48 overflow-y-auto">
                      {messages.map((msg, i) => (
                        <div key={i} className={`mb-2 ${msg.isMe ? 'text-right' : 'text-left'}`}>
                          <span className={`inline-block ${msg.isMe ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white' : 'bg-white'} px-3 py-2 rounded-xl shadow-sm max-w-xs`}>
                            <p className={`text-xs font-bold ${msg.isMe ? 'text-pink-100' : 'text-pink-500'}`}>{msg.user}</p>
                            <p className="text-sm">{msg.text}</p>
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                        onClick={(e) => e.stopPropagation()}
                        placeholder="Type your message... 💬"
                        className="flex-1 px-4 py-3 rounded-xl border-3 border-pink-300 focus:border-pink-500 focus:outline-none bg-white text-sm"
                      />
                      <button
                        onClick={(e) => { e.stopPropagation(); sendMessage(); }}
                        className="p-3 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl text-white hover:shadow-lg transition-shadow"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Users in room */}
                    <h3 className="font-black text-cyan-600 mt-4 mb-2">👥 Users in this room:</h3>
                    <div className="space-y-2">
                      {habboUsers.map((user, i) => (
                        <div key={i} className="bg-white/80 rounded-xl p-3 flex items-center gap-3 border-2 border-cyan-200">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center text-xl">
                            {['👧', '👦', '👩', '🧑', '👨'][i]}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-bold text-gray-800">{user.status} {user.name}</p>
                            <p className="text-xs text-gray-500">{user.motto}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="bg-white/80 backdrop-blur rounded-2xl p-4 mb-4 border-4 border-cyan-300 shadow-xl">
                    <h2 className="text-lg font-black text-cyan-600 flex items-center gap-2">
                      <Users className="w-6 h-6" />
                      Habbo Hotel Social
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">🏨 Enter a room and start chatting!</p>
                  </div>

                  {/* Online Stats */}
                  <div className="bg-gradient-to-r from-cyan-400 to-teal-400 rounded-2xl p-4 mb-4 shadow-lg">
                    <p className="text-white font-bold text-center">
                      👥 <span className="text-2xl">12,847</span> users online right now!
                    </p>
                  </div>

                  {/* Rooms */}
                  <h3 className="font-black text-pink-600 mb-3">✨ Popular Rooms ✨</h3>
                  <div className="space-y-3">
                    {habboRooms.map(room => (
                      <button
                        key={room.id}
                        onClick={(e) => { e.stopPropagation(); setSelectedRoom(room); playNavigate(); }}
                        className="w-full bg-white/90 backdrop-blur rounded-2xl p-4 border-4 border-pink-200 hover:border-pink-400 shadow-lg hover:shadow-xl transition-all text-left flex items-center gap-4"
                      >
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${room.theme === 'pink' ? 'from-pink-400 to-rose-400' : room.theme === 'cyan' ? 'from-cyan-400 to-teal-400' : 'from-purple-400 to-pink-400'} flex items-center justify-center text-3xl shadow-md`}>
                          {room.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-black text-gray-800">{room.name}</h4>
                          <p className="text-sm text-gray-500">👥 {room.users} users</p>
                        </div>
                        <ChevronRight className="w-6 h-6 text-pink-400" />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* PROFILE TAB - MySpace Creator */}
          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white/80 backdrop-blur rounded-2xl p-4 mb-4 border-4 border-pink-300 shadow-xl">
                <h2 className="text-lg font-black text-pink-600 flex items-center gap-2">
                  <User className="w-6 h-6" />
                  MySpace Profile Creator
                </h2>
                <p className="text-sm text-gray-500 mt-1">✨ Customize your vibe! ✨</p>
              </div>

              {/* Profile Preview */}
              <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl overflow-hidden mb-4 border-4 border-pink-500 shadow-xl">
                {/* Custom Header */}
                <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 p-1">
                  <div className="bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400 p-1">
                    <div className="bg-gray-900 p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-pink-400 to-cyan-400 flex items-center justify-center text-4xl border-4 border-pink-400 shadow-lg">
                          {profile.mood}
                        </div>
                        <div>
                          <h3 className="text-white font-black text-xl">{profile.name}</h3>
                          <p className="text-pink-400 text-sm">{profile.status}</p>
                          <p className="text-cyan-400 text-xs mt-1">📍 {profile.location} • {profile.age} yrs old</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Now Playing */}
                <div className="bg-gray-800 p-3 flex items-center gap-3 border-y-2 border-pink-500">
                  <Music className="w-5 h-5 text-pink-400 animate-pulse" />
                  <div>
                    <p className="text-xs text-gray-400">🎵 Now Playing:</p>
                    <p className="text-pink-400 text-sm font-bold">{profile.song}</p>
                  </div>
                </div>

                {/* Bio */}
                <div className="p-4">
                  <h4 className="text-cyan-400 font-black mb-2">✨ About Me ✨</h4>
                  <p className="text-white text-sm whitespace-pre-line font-medium leading-relaxed">
                    {profile.bio}
                  </p>
                </div>

                {/* Top 8 */}
                <div className="p-4 border-t-2 border-cyan-500">
                  <h4 className="text-pink-400 font-black mb-3 text-center">💖 My Top 8 💖</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {top8.map((friend, i) => (
                      <div key={i} className="text-center">
                        <div className="w-12 h-12 mx-auto rounded-lg bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center text-lg border-2 border-pink-400">
                          {['👧', '👦', '👩', '🧑', '👨', '👧', '👦', '👩'][i]}
                        </div>
                        <p className="text-pink-300 text-xs mt-1 truncate">{friend}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Comment Section */}
                <div className="p-4 border-t-2 border-pink-500">
                  <h4 className="text-cyan-400 font-black mb-3">💬 Comments ({3})</h4>
                  {[
                    { user: 'xXPrincessKatieXx', text: 'Your profile is sooo cute!! 💕💕', time: '2 hours ago' },
                    { user: 'CoolDude2011', text: 'Nice page! 😎', time: '5 hours ago' },
                    { user: 'BubbleGumQueen', text: '✨ FRAND REQUEST!! ✨', time: '1 day ago' },
                  ].map((comment, i) => (
                    <div key={i} className="bg-gray-800/80 rounded-xl p-3 mb-2 border-l-4 border-pink-400">
                      <div className="flex items-center gap-2">
                        <span className="text-pink-400 text-xs font-bold">{comment.user}</span>
                        <span className="text-gray-500 text-xs">• {comment.time}</span>
                      </div>
                      <p className="text-white text-sm mt-1">{comment.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Edit Profile */}
              <div className="bg-white/90 backdrop-blur rounded-2xl p-4 border-4 border-cyan-300 shadow-xl">
                <h3 className="font-black text-cyan-600 mb-4 flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  Edit Your Profile
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-bold text-gray-700">Display Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full mt-1 px-4 py-2 rounded-xl border-2 border-pink-300 focus:border-pink-500 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700">Status</label>
                    <input
                      type="text"
                      value={profile.status}
                      onChange={(e) => setProfile({ ...profile, status: e.target.value })}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full mt-1 px-4 py-2 rounded-xl border-2 border-pink-300 focus:border-pink-500 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700">About Me</label>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      onClick={(e) => e.stopPropagation()}
                      rows={3}
                      className="w-full mt-1 px-4 py-2 rounded-xl border-2 border-pink-300 focus:border-pink-500 focus:outline-none text-sm resize-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700">Current Song</label>
                    <select
                      value={profile.song}
                      onChange={(e) => setProfile({ ...profile, song: e.target.value })}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full mt-1 px-4 py-2 rounded-xl border-2 border-pink-300 focus:border-pink-500 focus:outline-none text-sm bg-white"
                    >
                      <option>Britney Spears - Toxic</option>
                      <option>Lady Gaga - Poker Face</option>
                      <option>Katy Perry - California Gurls</option>
                      <option>Black Eyed Peas - I Gotta Feeling</option>
                      <option>Taylor Swift - Love Story</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700">Mood</label>
                    <div className="flex gap-2 mt-1">
                      {['💖', '😎', '🎀', '🔥', '👼', '🥳', '😢', '💪'].map(mood => (
                        <button
                          key={mood}
                          onClick={(e) => { e.stopPropagation(); setProfile({ ...profile, mood }); playClick(); }}
                          className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all ${profile.mood === mood ? 'bg-pink-400 scale-110 shadow-lg' : 'bg-gray-100 hover:bg-pink-100'}`}
                        >
                          {mood}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <GlitterButton
                  onClick={(e: any) => { e.stopPropagation(); playSuccess(); }}
                  className="w-full mt-4 py-3"
                >
                  💾 Save Profile Changes
                </GlitterButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-gradient-to-r from-white via-pink-50 to-white border-t-4 border-pink-400 shadow-2xl z-20">
        <div className="flex justify-around py-2">
          {[
            { id: 'home', icon: Home, label: 'Home' },
            { id: 'games', icon: Gamepad2, label: 'Games' },
            { id: 'habbo', icon: Users, label: 'Habbo' },
            { id: 'profile', icon: User, label: 'Profile' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={(e) => { e.stopPropagation(); handleTabChange(tab.id); }}
              className={`flex flex-col items-center py-2 px-4 rounded-xl transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-t from-pink-200 to-pink-100 scale-105'
                  : 'hover:bg-pink-50'
              }`}
            >
              <tab.icon className={`w-6 h-6 ${
                activeTab === tab.id ? 'text-pink-500' : 'text-gray-400'
              }`} />
              <span className={`text-xs font-bold mt-1 ${
                activeTab === tab.id ? 'text-pink-600' : 'text-gray-400'
              }`}>
                {tab.label}
              </span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="navIndicator"
                  className="w-1 h-1 rounded-full bg-pink-500 mt-1"
                />
              )}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
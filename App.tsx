import React, { useState, useEffect } from 'react';
import { TopologyGraph } from './components/TopologyGraph';
import { EventAnalyzer } from './components/EventAnalyzer';
import { NavBar } from './components/NavBar';
import { UserProfile, TagColor, FeedItem } from './types';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Login } from './components/Login';
import { AdminDashboard } from './components/AdminDashboard';
import { MockBackend } from './services/mockBackend';

const MainContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const { t } = useLanguage();
  const { user, isAdmin } = useAuth();
  
  // State for interactive data
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const [matches, setMatches] = useState<UserProfile[]>([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);

  // Load data on mount
  useEffect(() => {
    const initData = async () => {
      if (user) {
        const f = await MockBackend.getFeed();
        setFeed(f);
        const m = await MockBackend.getPotentialMatches(user.id);
        setMatches(m);
      }
    };
    initData();
  }, [user]);

  // Handle Actions
  const handleJoinSquad = (feedId: string) => {
    setFeed(prev => prev.map(item => 
      item.id === feedId ? { ...item, isJoined: !item.isJoined } : item
    ));
  };

  const handleSwipe = (direction: 'left' | 'right') => {
    if (currentMatchIndex < matches.length) {
      // Simulate backend update
      // In real app: await MockBackend.swipe(matches[currentMatchIndex].id, direction);
      setCurrentMatchIndex(prev => prev + 1);
    }
  };

  if (isAdmin) {
    return <AdminDashboard />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'feed':
        return (
          <div className="p-4 space-y-4 pb-24 pt-16">
            <h1 className="text-3xl font-black text-white mb-6">{t('flow')} <span className="text-brand-neon">.</span></h1>
            {feed.map((item) => (
              <div key={item.id} className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-700 transition-all hover:border-gray-600">
                <div className="h-48 bg-gray-700 relative">
                    <img src={`https://picsum.photos/500/300?random=${item.id}`} className="w-full h-full object-cover opacity-80" />
                    <div className="absolute bottom-2 left-2 flex space-x-1">
                        <span className="bg-black/50 backdrop-blur text-brand-gold text-xs px-2 py-1 rounded-md">{t('match_percent')} {item.user.compatibilityScore || 90}%</span>
                    </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center space-x-2">
                        <img src={item.user.avatarUrl} className="w-6 h-6 rounded-full" />
                        <h3 className="font-bold text-white text-sm">{item.user.name}</h3>
                    </div>
                    <div className="flex space-x-1">
                        {item.user.tags.slice(0,2).map(tag => (
                             <span key={tag.id} className={`w-2 h-2 rounded-full bg-${tag.color}`}></span>
                        ))}
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-3">
                    {item.text}
                  </p>
                  <div className="flex justify-between items-center">
                     <button 
                        onClick={() => handleJoinSquad(item.id)}
                        className={`text-sm font-bold transition-colors ${
                            item.isJoined ? 'text-brand-gold' : 'text-brand-neon hover:text-white'
                        }`}
                     >
                        {item.isJoined ? `✓ ${t('joined')}` : t('join_squad')}
                     </button>
                     <span className="text-gray-600 text-xs">{item.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      case 'match':
        const currentProfile = matches[currentMatchIndex];
        
        if (!currentProfile) {
             return (
                 <div className="h-screen flex flex-col items-center justify-center p-4 text-center">
                     <div className="text-6xl mb-4">🪐</div>
                     <h2 className="text-xl font-bold text-white mb-2">No more souls nearby.</h2>
                     <p className="text-gray-500">The void is quiet today.</p>
                 </div>
             )
        }

        return (
          <div className="h-screen flex flex-col items-center justify-center p-4 pb-24 bg-gradient-to-b from-gray-900 to-black">
             <div className="w-full max-w-sm bg-gray-800 rounded-3xl p-6 border border-gray-700 text-center shadow-2xl relative animate-float">
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                     <div className="w-24 h-24 rounded-full border-4 border-brand-neon overflow-hidden bg-black">
                        <img src={currentProfile.avatarUrl} className="w-full h-full object-cover" />
                     </div>
                </div>
                <div className="mt-12">
                    <h2 className="text-2xl font-bold text-white">{currentProfile.name}</h2>
                    <p className="text-brand-neon text-sm mb-4">{currentProfile.compatibilityScore}% {t('match_percent')}</p>
                    
                    <div className="flex flex-wrap justify-center gap-2 mb-6">
                        {currentProfile.tags.map(tag => (
                            <span key={tag.id} className={`px-2 py-1 bg-${tag.color}/10 text-${tag.color} text-xs rounded border border-${tag.color}/30`}>
                                {tag.label}
                            </span>
                        ))}
                    </div>

                    <div className="p-4 bg-gray-900 rounded-xl mb-6 text-left">
                        <p className="text-gray-400 text-xs italic">"{currentProfile.bio}"</p>
                    </div>

                    <div className="flex justify-center space-x-6">
                        <button 
                            onClick={() => handleSwipe('left')}
                            className="w-14 h-14 rounded-full bg-gray-800 border border-gray-600 flex items-center justify-center text-2xl shadow-lg hover:bg-brand-red hover:border-brand-red hover:text-black transition-all"
                        >
                            ❌
                        </button>
                        <button 
                            onClick={() => handleSwipe('right')}
                            className="w-16 h-16 rounded-full bg-brand-neon flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(0,255,157,0.4)] hover:scale-110 transition-transform text-black"
                        >
                            🔥
                        </button>
                    </div>
                </div>
             </div>
             <p className="mt-8 text-gray-500 text-xs text-center">{t('match_reason')}</p>
          </div>
        );
      case 'analyze':
        return (
          <div className="p-4 pb-24 min-h-screen pt-16">
             <h1 className="text-3xl font-black text-white mb-6">{t('refine_self')} <span className="text-brand-neon">.</span></h1>
             <EventAnalyzer />
             
             {/* Consumption Widget */}
             <div className="mt-8 p-4 bg-gray-900 rounded-xl border border-gray-800">
                <h3 className="text-gray-400 text-sm uppercase tracking-wide mb-4">{t('anti_consumerism')}</h3>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-white">Iphone 15 Pro</span>
                    <span className="text-brand-red">-$3.20/day</span>
                </div>
                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-brand-red w-1/4 h-full"></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">{t('usage_suggestion')}</p>
             </div>
          </div>
        );
      case 'profile':
      default:
        return (
          <div className="h-screen w-full bg-black relative overflow-hidden flex flex-col">
            <div className="absolute top-4 left-4 z-10">
              <h1 className="text-4xl font-black text-white tracking-tighter">{t('app_title')}<br/><span className="text-brand-neon">{t('app_subtitle')}</span></h1>
            </div>
            
            <div className="flex-1 flex items-center justify-center relative">
                {/* Decorative Background Gradients */}
                <div className="absolute w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl -top-20 -right-20 pointer-events-none"></div>
                <div className="absolute w-96 h-96 bg-brand-neon/10 rounded-full blur-3xl bottom-20 -left-20 pointer-events-none"></div>

                {/* The D3 Graph */}
                <div className="w-full h-full" id="topology-container">
                    {user && <TopologyGraph user={user} width={window.innerWidth} height={window.innerHeight * 0.8} />}
                </div>
            </div>

            {/* Overlay Stats */}
            <div className="absolute bottom-24 w-full px-6 flex justify-between text-white z-10">
                <div>
                    <p className="text-xs text-gray-400 uppercase">{t('community_trust')}</p>
                    <p className="text-2xl font-bold font-mono">840 <span className="text-brand-neon text-sm">{t('high')}</span></p>
                </div>
                <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase">{t('curling_index')}</p>
                    <p className="text-2xl font-bold font-mono text-brand-blue">12% <span className="text-gray-500 text-sm">{t('low')}</span></p>
                </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed top-4 right-4 z-50">
        <LanguageSwitcher />
      </div>
      {renderContent()}
      <NavBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

const App: React.FC = () => {
  const { isAuthenticated } = useAuth();
  
  return isAuthenticated ? <MainContent /> : <Login />;
}

const AppWrapper: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </LanguageProvider>
  );
}

export default AppWrapper;
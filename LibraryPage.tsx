import React, { useState, useMemo } from 'react';
import { SERIES_DATA } from './constants';
import { Video } from './types';
import GlassCard from './components/GlassCard';
import Icon from './components/Icon';

interface LibraryPageProps {
    onSelectVideo: (video: Video) => void;
}

const LibraryPage: React.FC<LibraryPageProps> = ({ onSelectVideo }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedSeries, setExpandedSeries] = useState<string | null>(null);
    const [isIndexOpen, setIsIndexOpen] = useState(false);

    const courseSeries = useMemo(() => SERIES_DATA.filter(s => s.category === 'course'), []);

    const filteredSeries = useMemo(() => {
        return courseSeries.filter(series =>
            series.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm, courseSeries]);

    const scrollToSeries = (id: string) => {
        setExpandedSeries(id);
        setIsIndexOpen(false);
        setTimeout(() => {
            const element = document.getElementById(`series-${id}`);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    };

    return (
        <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto animate-fade-in relative">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">الدورات العلمية</h1>
                    <p className="text-slate-400">تصفح واستكشف الدورات والمحاضرات.</p>
                </div>
                <button
                    onClick={() => setIsIndexOpen(true)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-emerald-900/20"
                >
                    <Icon name="List" size={20} />
                    <span className="hidden sm:inline">فهرس الدورات</span>
                </button>
            </header>

            {/* Index Overlay */}
            {isIndexOpen && (
                <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
                    <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setIsIndexOpen(false)}></div>
                    <aside className="relative w-full max-w-sm bg-slate-900 h-full border-s border-slate-700 shadow-2xl overflow-y-auto animate-slide-in-left">
                        <div className="p-6 border-b border-slate-800 flex justify-between items-center sticky top-0 bg-slate-900 z-10">
                            <h2 className="text-xl font-bold text-white">فهرس الدورات</h2>
                            <button onClick={() => setIsIndexOpen(false)} className="text-slate-400 hover:text-white p-2">
                                <Icon name="X" size={24} />
                            </button>
                        </div>
                        <div className="p-4 space-y-1">
                            {courseSeries.map(series => (
                                <button
                                    key={series.id}
                                    onClick={() => scrollToSeries(series.id)}
                                    className="w-full text-right p-3 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-emerald-400 transition-all flex items-center gap-3 group"
                                >
                                    <Icon name={series.icon} size={18} className="text-slate-500 group-hover:text-emerald-500" />
                                    <span className="flex-1 truncate">{series.title}</span>
                                </button>
                            ))}
                        </div>
                    </aside>
                </div>
            )}

            <div className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-lg py-4 -mx-4 px-4">
                <div className="max-w-7xl mx-auto">
                    <input
                        type="text"
                        placeholder="ابحث عن دورة..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-full px-5 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSeries.map(series => (
                    <GlassCard key={series.id} id={`series-${series.id}`} className="flex flex-col scroll-mt-24">
                        <div className="flex items-start gap-4 mb-4 cursor-pointer" onClick={() => setExpandedSeries(expandedSeries === series.id ? null : series.id)}>
                            <div className="bg-gradient-to-br from-emerald-800 to-emerald-600 p-3 rounded-2xl shadow-inner shadow-white/10">
                                <Icon name={series.icon} size={24} className="text-white" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-white">{series.title}</h3>
                                <p className="text-sm text-slate-400 font-light">{series.description}</p>
                            </div>
                        </div>

                        {expandedSeries === series.id && (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
                                {series.videos.map((video, index) => (
                                    <div
                                        key={video.id}
                                        onClick={() => onSelectVideo(video)}
                                        className="group cursor-pointer aspect-video rounded-xl overflow-hidden relative border border-slate-700/50"
                                        style={{ animation: `fade-in-up 0.5s ${index * 0.05}s ease-out forwards`, opacity: 0 }}
                                    >
                                        <img src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`} alt={video.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <Icon name="Clapperboard" className="text-white transform scale-75 group-hover:scale-100 transition-transform" size={32} />
                                        </div>
                                        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/90 to-transparent">
                                            <p className="text-white text-[10px] font-medium truncate">{video.title}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </GlassCard>
                ))}
                {filteredSeries.length === 0 && (
                    <p className="text-slate-400 md:col-span-2 lg:col-span-3 text-center py-12">لا توجد نتائج بحث مطابقة.</p>
                )}
            </div>
            <style>{`
        @keyframes fade-in-up {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .animate-fade-in {
            animation: fade-in 0.5s ease-out;
        }
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .animate-slide-in-left {
            animation: slide-in-left 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes slide-in-left {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
       `}</style>
        </div>
    );
};

export default LibraryPage;

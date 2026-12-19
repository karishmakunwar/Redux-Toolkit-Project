import { useState } from 'react';
import { Search, ArrowRight, Flame } from 'lucide-react';
import { useDispatch, useSelector } from "react-redux"
import { setQuery, setActiveTabs } from '../redux/features/searchSlice';
const tabs = [
    { id: 'all', label: 'All' },
    { id: 'photos', label: 'Images' },
    { id: 'gifs', label: 'GIFs' },
];
const trendingTags = ['nature', 'aesthetic', 'wallpaper', 'cute'];

export const HeroPage = () => {
    const [text, setText] = useState('');
    const activeTab = useSelector((state) => state.search.activeTab);
    const dispatch = useDispatch();

    const handleSearch = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        dispatch(setQuery(text.trim()));
    };

    const handleTrendingClick = (tag) => {
        setText(tag);
        dispatch(setQuery(tag));
    };

    return (
        <section className="relative flex-1 w-full">
            <div
                className="relative w-full py-14 px-6 md:px-12 bg-cover bg-center bg-no-repeat overflow-hidden"
                style={{ backgroundImage: "url('/hero.webp')" }}
            >
                {/* Dark + Purple Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-purple-950/60 via-[#0c0a14]/70 to-[#0c0a14]" />

                {/* Content */}
                <div className="relative z-10 max-w-3xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                        Explore the <span className="text-purple-400">creative</span> world.
                    </h1>
                    <p className="mt-2.5 text-sm sm:text-base text-gray-300">
                        Find inspiration from millions of visuals.
                    </p>

                    {/* Search Bar */}
                    <form
                        onSubmit={handleSearch}
                        className="mt-7 flex items-center bg-[#181424]/90 border border-white/15 rounded-full p-1.5 pl-5 shadow-2xl backdrop-blur-md focus-within:border-gray-600 transition-colors"
                    >
                        <Search className="w-5 h-5 text-gray-400 shrink-0" />
                        <input
                            type="text"

                            value={text}
                            onChange={(e) => setText(e.target.value)}

                            placeholder="Search for anything... mountains, design, anime, nature"
                            className="w-full bg-transparent px-3.5 py-2 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none"
                        />
                        <button
                            type="submit"
                            aria-label="Search"
                            className="w-10 h-10 rounded-full bg-purple-600 hover:bg-purple-500 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-lg shadow-purple-600/30"
                        >
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </form>

                    {/* Tabs & Trending */}
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        {/* Tabs */}
                        <div className="flex items-center gap-2">
                            {tabs.map((tab) => {
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => dispatch(setActiveTabs(tab.id))}
                                        className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${isActive
                                            ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                                            : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        <span className="hidden sm:inline-block h-5 w-px bg-white/15" />

                        {/* Trending Tags */}
                        <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
                            <span className="flex items-center gap-1 text-gray-300 font-medium">
                                <Flame className="w-4 h-4 text-orange-400" />
                                Trending:
                            </span>
                            {trendingTags.map((tag) => (
                                <button
                                    key={tag}
                                    type="button"
                                    onClick={() => handleTrendingClick(tag)}
                                    className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-gray-200 transition-colors cursor-pointer"
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

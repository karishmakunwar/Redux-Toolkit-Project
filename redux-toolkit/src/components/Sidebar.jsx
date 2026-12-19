import { NavLink } from 'react-router-dom';
import { Compass, Heart, Plus } from 'lucide-react';

const navItems = [
    { id: 'explore', label: 'Explore', icon: Compass, to: '/' },
    { id: 'favourites', label: 'Favourites', icon: Heart, to: '/favourites' },
    { id: 'collections', label: 'Collections', icon: Plus, to: '/collection' },
];

export const Sidebar = () => {

    return (
        <aside className="sticky top-0 shrink-0 h-screen w-64 bg-[#110e1b] border-r border-white/10 text-white flex flex-col justify-between p-5 select-none">
            <div>
                {/* Brand */}
                <div className="flex items-center gap-3 pb-6 mb-6 border-b border-white/10">
                    <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 ring-2 ring-purple-500/40">
                        <img
                            src="/mediahub-logo.jpeg"
                            alt="MediaHub logo"
                            className="w-full h-full object-cover scale-125"
                        />
                    </div>
                    <div>
                        <h1 className="text-lg font-semibold tracking-tight leading-tight">
                            MediaHub
                        </h1>
                        <p className="text-[11px] text-purple-300/70">
                            Discover · Collect · Create
                        </p>
                    </div>
                </div>

                {/* Navigation */}
                <nav>
                    <ul className="space-y-1.5">
                        {navItems.map(({ id, label, icon: Icon, to }) => (
                            <li key={id}>
                                <NavLink
                                    to={to}
                                    className={({ isActive }) =>
                                        `w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${isActive
                                            ? 'bg-purple-600 text-white shadow-purple-600/30'
                                            : 'text-gray-300 hover:bg-white/10 hover:text-white'
                                        }`
                                    }
                                >
                                    <Icon className="w-5 h-5 shrink-0" />
                                    <span>{label}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-white/10 text-xs text-gray-400">
                MediaHub v1.0
            </div>
        </aside>
    );
};

import { useSelector } from "react-redux";
import { ResultCard } from "../components/ResultCard";
import { Heart } from "lucide-react";

export const Favourites = () => {
    const items = useSelector((state) => state.favourites.items);

    return (
        <section className="flex-1 min-h-screen bg-[#0c0a14] text-white">
            <div className="pt-12 pb-6 px-6 text-center">
                <h1 className="inline-flex items-center justify-center gap-3 text-3xl sm:text-5xl font-bold tracking-tight">
                    <Heart className="w-8 h-8 text-red-400 fill-red-400" />
                    Your <span className="text-purple-400">Favourites</span>
                </h1>
                <p className="mt-2.5 text-sm sm:text-base text-gray-400">
                    A collection of your most loved photos and GIFs
                </p>
            </div>

            {!items.length ? (
                <p className="p-8 text-center text-gray-400">
                    No favourites added yet.
                </p>
            ) : (
                <main className="p-8 columns-1 sm:columns-2 lg:columns-3 gap-5">
                    {items.map((item) => (
                        <ResultCard key={item.id} item={item} />
                    ))}
                </main>
            )}
        </section>
    );
};

import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ResultCard } from "../components/ResultCard";

export const CollectionPage = () => {
    const items = useSelector((state) => state.collection.items);

    return (
        <section className="flex-1 min-h-screen bg-[#0c0a14] text-white">
            <div
                className="relative w-full py-16 px-6 md:px-12 bg-cover bg-center bg-no-repeat overflow-hidden"
                style={{ backgroundImage: "url('/collection.webp')" }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-purple-950/60 via-[#0c0a14]/70 to-[#0c0a14]" />
                <div className="relative z-10 max-w-3xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
                        Curate your <span className="text-purple-400">creative</span> vault.
                    </h1>
                    <p className="mt-2.5 text-sm sm:text-base text-gray-300">
                        Organize and revisit your handpicked visuals anytime.
                    </p>
                </div>
            </div>

            {!items.length ? (
                <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
                    <h2 className="text-xl font-semibold text-white">Your collection is empty</h2>
                    <p className="mt-1.5 text-sm text-gray-400 max-w-sm">
                        Tap the + icon on any photo or GIF to add it to your vault.
                    </p>
                    <Link
                        to="/"
                        className="mt-6 px-6 py-2.5 rounded-full bg-purple-600 hover:bg-purple-500 text-sm font-medium text-white transition-colors shadow-lg shadow-purple-600/30"
                    >
                        Explore Media
                    </Link>
                </div>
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

import { useSelector } from "react-redux";
import { ResultCard } from "../components/ResultCard";

export const CollectionPage = () => {
    const items = useSelector((state) => state.collection.items);

    if (!items.length) {
        return <p className="p-8 text-gray-400">No collections added yet.</p>;
    }

    return (
        <div className="p-8 columns-1 sm:columns-2 lg:columns-3 gap-5">
            {items.map((item) => (
                <ResultCard key={item.id} item={item} />
            ))}
        </div>
    );
};
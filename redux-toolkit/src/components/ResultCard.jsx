import { Plus, Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavourite } from "../redux/features/favourites.Slice";
import { toggleCollection } from "../redux/features/collection.Slice";
import toast from 'react-hot-toast';

export const ResultCard = ({ item }) => {

    const dispatch = useDispatch();
    // Check karo ki ye item already favourite hai ya nahi (icon highlight karne ke liye)
    const kyaFavhai = useSelector((state) =>
        state.favourites.items.some((i) => i.id === item.id)
    );
    const kyacollhai = useSelector((state) =>
        state.collection.items.some((i) => i.id === item.id)
    );
    return (

        <div className="group break-inside-avoid mb-5 relative overflow-hidden">


            <img src={item.src} alt={item.title} className="w-full h-auto object-cover" />

            <div className="absolute top-2 right-2 flex gap-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
                <button
                    onClick={() => {
                        dispatch(toggleFavourite(item));
                        toast.success(kyaFavhai ? 'Removed from Favourites' : 'Added to Favourites!');
                    }}
                    className="bg-gray-800 rounded-full p-1.5 cursor-pointer"
                >
                    <Heart className={kyaFavhai ? "text-red-500 fill-red-500" : "text-white"} />
                </button>
                <button onClick={() => {
                    dispatch(toggleCollection(item));
                    toast.success(kyacollhai ? "Removed from Collections" : "Added to Collections")
                }} className="bg-gray-800 rounded-full p-1.5 cursor-pointer"><Plus className={kyacollhai ? "text-amber-500" : "text-white"} /></button>
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 text-sm text-white truncate opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {item.title}
            </div>



        </div>



    );
};
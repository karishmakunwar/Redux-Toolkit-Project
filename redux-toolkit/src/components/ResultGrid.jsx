import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPhotos, fetchGiffy } from '../api/mediaAPI';
import { setLoading, setResults, setError } from '../redux/features/searchSlice';
import { ResultCard } from './ResultCard';

const normalizePhotos = (items = []) =>
    items.map((item) => ({
        id: `photo-${item.id}`,
        type: 'photo',
        title: item.alt_description || 'Unsplash Photo',
        src: item.urls?.small || item.urls?.regular,
        source: 'Unsplash',
    }));

const normalizeGifs = (items = []) =>
    items.map((item) => ({
        id: `gif-${item.id}`,
        type: 'gif',
        title: item.title || 'Giphy GIF',
        src: item.images?.fixed_height?.url || item.images?.original?.url,
        source: 'Giphy',
    }));

export const ResultGrid = () => {
    const dispatch = useDispatch();
    const { query, activeTab, results, loading, error } = useSelector(
        (state) => state.search
    );

    useEffect(() => {
        const searchQuery = query?.trim() || 'nature';

        const getData = async () => {
            dispatch(setLoading(true));
            try {
                let data = [];

                if (activeTab === 'photos') {
                    const res = await fetchPhotos(searchQuery);
                    data = normalizePhotos(res?.results);
                } else if (activeTab === 'gifs') {
                    const res = await fetchGiffy(searchQuery);
                    data = normalizeGifs(res?.data);
                } else {
                    const [photosRes, gifsRes] = await Promise.all([
                        fetchPhotos(searchQuery, 1, 10),
                        fetchGiffy(searchQuery, 10),
                    ]);
                    data = [
                        ...normalizePhotos(photosRes?.results),
                        ...normalizeGifs(gifsRes?.data),
                    ];
                }

                dispatch(setResults(data));
            } catch (err) {
                dispatch(setError(err?.message || 'Failed to fetch media'));
            }
        };

        getData();
    }, [query, activeTab, dispatch]);

    if (loading) {
        return (
            <div className="px-6 md:px-12 py-12 text-center text-gray-400">
                Loading {activeTab}...
            </div>
        );
    }

    if (error) {
        return (
            <div className="px-6 md:px-12 py-12 text-center text-red-400">
                Error: {error}
            </div>
        );
    }

    if (!results.length) {
        return (
            <div className="px-6 md:px-12 py-12 text-center text-gray-400">
                No results found. Try another search!
            </div>
        );
    }

    return (
        <div className="px-6 md:px-12 py-8 columns-1 sm:columns-2 lg:columns-3 gap-5">
            {results.map((item) => (
                <ResultCard key={item.id} item={item} />
            ))}
        </div>
    );
};

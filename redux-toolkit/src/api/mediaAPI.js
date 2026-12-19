import axios from 'axios'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY

const GIFFY_KEY = import.meta.env.VITE_GIFFY_KEY

export async function fetchPhotos(query, page = 1, per_page = 100) {
    const res = await axios.get('https://api.unsplash.com/search/photos', {
        params: { query, page, per_page },
        headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` },
    });
    console.log(res.data);
    return res.data;
}

export async function fetchGiffy(query, limit = 100) {
    const res = await axios.get('https://api.giphy.com/v1/gifs/search', {
        params: { api_key: GIFFY_KEY, q: query, limit },
    })
    return res.data;

}
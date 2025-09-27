import { create } from "zustand";

const useLaunchStore = create((set, get) => ({
    launches: [],
    favorites: JSON.parse(localStorage.getItem("favorites")) || [],
    loading: false,
    error: null,

    // fetch launches from SpaceX API v4 (as specified in assignment)
    fetchLaunches: async () => {
        set({ loading: true, error: null });
        try {
            const res = await fetch("https://api.spacexdata.com/v4/launches");
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }
            const data = await res.json();
            set({ launches: data, loading: false });
        } catch (err) {
            set({ error: "Failed to load launches", loading: false });
            console.error("Failed to fetch launches:", err);
        }
    },

    // toggle favorite
    toggleFavorite: (id) => {
        const { favorites } = get();
        let updated;
        if (favorites.includes(id)) {
            updated = favorites.filter((fav) => fav !== id);
        } else {
            updated = [...favorites, id];
        }

        try {
            localStorage.setItem("favorites", JSON.stringify(updated));
            set({ favorites: updated });
        } catch (err) {
            console.error("Failed to save favorites to localStorage:", err);
        }
    },
}));

export default useLaunchStore;

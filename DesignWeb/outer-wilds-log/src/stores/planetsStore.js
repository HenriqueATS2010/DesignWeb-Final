import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';
import { planets } from '../data/planets';
import { load, save } from '../utils/storage';

const KEY = 'ow:favoritos';

// planetas, busca, filtro e favoritos
export const usePlanetsStore = defineStore('planets', () => {
    const list = ref(planets);
    const favorites = ref(load(KEY, []));
    const search = ref('');
    const typeFilter = ref('todos');

    watch(favorites, (value) => save(KEY, value), { deep: true });

    const filtered = computed(() => {
        const term = search.value.trim().toLowerCase();

        return list.value.filter((p) => {
            const matchType = typeFilter.value === 'todos' || p.type === typeFilter.value;
            const text = `${p.name} ${p.summary}`.toLowerCase();
            return matchType && text.includes(term);
        });
    });

    const favoriteList = computed(() => list.value.filter((p) => favorites.value.includes(p.id)));

    const getById = (id) => list.value.find((p) => p.id === id);
    const isFavorite = (id) => favorites.value.includes(id);

    function toggleFavorite(id) {
        if (isFavorite(id)) {
            favorites.value = favorites.value.filter((f) => f !== id);
        } else {
            favorites.value.push(id);
        }
    }

    function clearFavorites() {
        favorites.value = [];
    }

    return {
        list,
        favorites,
        search,
        typeFilter,
        filtered,
        favoriteList,
        getById,
        isFavorite,
        toggleFavorite,
        clearFavorites
    };
});

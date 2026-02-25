import { defineStore } from 'pinia';

export type Mood = 'neutral' | 'mid-sad' | 'sad';

export const useUIStore = defineStore('ui', {
    state: () => ({
        mood: 'neutral' as Mood,
    }),
    actions: {
        setMood(newMood: Mood) {
            this.mood = newMood;
        },
        reset() {
            this.mood = 'neutral';
        }
    },
});

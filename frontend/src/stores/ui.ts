import { defineStore } from 'pinia';

export type Mood = 'neutral' | 'mid-sad' | 'sad' | 'happy' | 'poker-face';

export const useUIStore = defineStore('ui', {
    state: () => ({
        mood: 'neutral' as Mood,
        percentage: 50,
    }),
    actions: {
        setMood(newMood: Mood) {
            this.mood = newMood;
            if (newMood === 'sad') this.percentage = 0;
            if (newMood === 'neutral') this.percentage = 50;
            if (newMood === 'happy') this.percentage = 100;
        },
        setPercentage(val: number) {
            this.percentage = Math.min(100, Math.max(0, val));
            if (this.mood !== 'poker-face' && this.mood !== 'mid-sad') {
                if (this.percentage < 33) this.mood = 'sad';
                else if (this.percentage < 66) this.mood = 'neutral';
                else this.mood = 'happy';
            }
        },
        increaseHappiness(amount: number) {
            this.setPercentage(this.percentage + amount);
        },
        reset() {
            this.mood = 'neutral';
            this.percentage = 50;
        }
    },
});

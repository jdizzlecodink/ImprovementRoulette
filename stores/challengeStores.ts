import { create } from "zustand";

interface Challenge {
    challenge: string;
    points: number;
    category: string;
}

interface State {
    challenge: Challenge | null;
}

interface Action {
    setChallenge: (challenge: Challenge) => void;
    clearChallenge: () => void;
}

export const useChallengeStore = create<State & Action>((set) => ({
    challenge: null,

    setChallenge: (challenge) => set({ challenge }),

    clearChallenge: () => set({ challenge: null }),
}));
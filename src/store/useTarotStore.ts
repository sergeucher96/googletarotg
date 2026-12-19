import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getZodiacSignByDate } from '../data/astrology';
import { getCardById } from '../data/cards';
import { drawRandomCards, getTodayIsoDate } from '../services/deckService';
import { getTelegramDefaultName } from '../services/telegramService';
import type {
  AppSettings,
  DrawnCard,
  SavedDailyCard,
  SpreadHistoryEntry,
  SpreadId,
  ZodiacSignId,
} from '../types/tarot';

interface TarotState {
  userName: string;
  settings: AppSettings;
  zodiacSign: ZodiacSignId;
  birthDate: string | null;
  streakDays: number;
  lastPracticeDate: string | null;
  plusInterestRecorded: boolean;
  dailyCard: SavedDailyCard | null;
  favoriteCardIds: number[];
  openedCardIds: number[];
  history: SpreadHistoryEntry[];

  setUserName: (name: string) => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  setZodiacSign: (sign: ZodiacSignId) => void;
  setBirthDate: (birthDate: string | null) => void;
  togglePlusInterest: () => void;
  resetStreak: () => void;
  getTodayDailyCard: () => SavedDailyCard | null;
  pickDailyCard: (drawn: DrawnCard) => SavedDailyCard;
  drawDailyCard: () => SavedDailyCard;
  toggleFavoriteCard: (cardId: number) => void;
  markCardsOpened: (cardIds: readonly number[]) => void;
  recordReading: (params: {
    spreadId: SpreadId;
    spreadTitle: string;
    cards: DrawnCard[];
    question?: string;
  }) => void;
  updateReadingNote: (entryId: string, note: string) => void;
  deleteReading: (entryId: string) => void;
  clearHistory: () => void;
}

function getYesterdayIsoDate(todayIso: string): string {
  const [y, m, d] = todayIso.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) - 1);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function computeNextStreak(lastDate: string | null, currentStreak: number, todayIso: string): number {
  if (lastDate === todayIso) return Math.max(1, currentStreak);
  if (lastDate === getYesterdayIsoDate(todayIso)) return Math.max(1, currentStreak) + 1;
  return 1;
}

function readLegacyDailyCard(): SavedDailyCard | null {
  try {
    const raw = localStorage.getItem('taro-project-daily-card');
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedDailyCard>;
    if (
      typeof parsed.date === 'string' &&
      parsed.date === getTodayIsoDate() &&
      typeof parsed.cardId === 'number' &&
      typeof parsed.isReversed === 'boolean' &&
      getCardById(parsed.cardId)
    ) {
      return {
        date: parsed.date,
        cardId: parsed.cardId,
        isReversed: parsed.isReversed,
      };
    }
  } catch {
    return null;
  }
  return null;
}

function readLegacyFavorites(): number[] {
  try {
    const raw = localStorage.getItem('taro-project-favorites');
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (id): id is number => typeof id === 'number' && Number.isInteger(id) && Boolean(getCardById(id)),
    );
  } catch {
    return [];
  }
}

function readLegacyUserName(): string {
  try {
    const saved = localStorage.getItem('taro-project-profile-name')?.trim();
    if (saved) return saved;
  } catch {
    // Ignore storage read failure
  }
  return getTelegramDefaultName();
}

export const useTarotStore = create<TarotState>()(
  persist(
    (set, get) => ({
      userName: readLegacyUserName(),
      settings: {
        allowReversedCards: true,
      },
      zodiacSign: 'aries',
      birthDate: null,
      streakDays: 0,
      lastPracticeDate: null,
      plusInterestRecorded: false,
      dailyCard: readLegacyDailyCard(),
      favoriteCardIds: readLegacyFavorites(),
      openedCardIds: [],
      history: [],

      setUserName: (name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        set({ userName: trimmed });
      },

      updateSettings: (partial) =>
        set((state) => ({
          settings: { ...state.settings, ...partial },
        })),

      setZodiacSign: (zodiacSign) => set({ zodiacSign }),

      setBirthDate: (birthDate) =>
        set((state) => ({
          birthDate,
          zodiacSign: birthDate ? getZodiacSignByDate(birthDate) : state.zodiacSign,
        })),

  togglePlusInterest: () =>
    set((state) => ({
      plusInterestRecorded: !state.plusInterestRecorded,
    })),

  resetStreak: () => set({ streakDays: 0 }),

      getTodayDailyCard: () => {
        const current = get().dailyCard;
        if (!current) return null;
        if (current.date !== getTodayIsoDate()) return null;
        if (!getCardById(current.cardId)) return null;
        return current;
      },

      pickDailyCard: (drawn) => {
        const existing = get().getTodayDailyCard();
        if (existing) return existing;

        const today = getTodayIsoDate();
        const nextDaily: SavedDailyCard = {
          date: today,
          cardId: drawn.cardId,
          isReversed: drawn.isReversed,
        };

        set((state) => {
          const nextOpened = state.openedCardIds.includes(drawn.cardId)
            ? state.openedCardIds
            : [...state.openedCardIds, drawn.cardId];

          const dailyEntry: SpreadHistoryEntry = {
            id: `daily-${today}`,
            spreadId: 'daily',
            spreadTitle: 'Daily Card',
            cards: [drawn],
            completedAt: new Date().toISOString(),
          };

          const withoutTodayDuplicate = state.history.filter(
            (item) => item.id !== dailyEntry.id,
          );

          return {
            dailyCard: nextDaily,
            openedCardIds: nextOpened,
            history: [dailyEntry, ...withoutTodayDuplicate],
            lastPracticeDate: today,
            streakDays: computeNextStreak(state.lastPracticeDate, state.streakDays, today),
          };
        });

        return nextDaily;
      },

      drawDailyCard: () => {
        const existing = get().getTodayDailyCard();
        if (existing) return existing;
        const [drawn] = drawRandomCards(1, get().settings.allowReversedCards);
        return get().pickDailyCard(drawn);
      },

      toggleFavoriteCard: (cardId) =>
        set((state) => {
          const exists = state.favoriteCardIds.includes(cardId);
          return {
            favoriteCardIds: exists
              ? state.favoriteCardIds.filter((id) => id !== cardId)
              : [...state.favoriteCardIds, cardId],
          };
        }),

      markCardsOpened: (cardIds) =>
        set((state) => {
          const merged = new Set(state.openedCardIds);
          let changed = false;
          for (const id of cardIds) {
            if (!merged.has(id) && getCardById(id)) {
              merged.add(id);
              changed = true;
            }
          }
          return changed ? { openedCardIds: Array.from(merged) } : state;
        }),

      recordReading: ({ spreadId, spreadTitle, cards, question }) =>
        set((state) => {
          const today = getTodayIsoDate();
          const entry: SpreadHistoryEntry = {
            id: `${spreadId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            spreadId,
            spreadTitle,
            question: question?.trim() || undefined,
            cards,
            completedAt: new Date().toISOString(),
          };

          const openedSet = new Set(state.openedCardIds);
          for (const card of cards) {
            openedSet.add(card.cardId);
          }

          return {
            openedCardIds: Array.from(openedSet),
            history: [entry, ...state.history],
            lastPracticeDate: today,
            streakDays: computeNextStreak(state.lastPracticeDate, state.streakDays, today),
          };
        }),

      updateReadingNote: (entryId, note) =>
        set((state) => ({
          history: state.history.map((entry) =>
            entry.id === entryId ? { ...entry, note } : entry,
          ),
        })),

      deleteReading: (entryId) =>
        set((state) => ({
          history: state.history.filter((entry) => entry.id !== entryId),
        })),

      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'taro-project-store-v1',
      version: 1,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

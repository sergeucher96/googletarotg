import { create } from 'zustand';
import type {
  AppTab,
  AstrologySection,
  SpreadCategory,
  SpreadId,
  ZodiacSignId,
} from '../types/tarot';

interface NavigationState {
  activeTab: AppTab;
  activeSpreadId: SpreadId | null;
  selectedDeckCardId: number | null;
  spreadCategoryFilter: SpreadCategory;
  astrologySection: AstrologySection;
  selectedConstellationId: ZodiacSignId | null;

  navigateToTab: (tab: AppTab) => void;
  openAstrology: (section?: AstrologySection, constellationId?: ZodiacSignId) => void;
  setAstrologySection: (section: AstrologySection) => void;
  setSelectedConstellationId: (id: ZodiacSignId | null) => void;
  openSpread: (spreadId: SpreadId) => void;
  closeActiveSpread: () => void;
  openSpreadsWithCategory: (category: SpreadCategory) => void;
  setSpreadCategoryFilter: (category: SpreadCategory) => void;
  openCardInDeck: (cardId: number) => void;
  selectDeckCard: (cardId: number | null) => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  activeTab: 'home',
  activeSpreadId: null,
  selectedDeckCardId: null,
  spreadCategoryFilter: 'all',
  astrologySection: 'horoscope',
  selectedConstellationId: null,

  navigateToTab: (tab) =>
    set({
      activeTab: tab,
      activeSpreadId: null,
      selectedDeckCardId: null,
    }),

  openAstrology: (section = 'horoscope', constellationId) =>
    set((state) => ({
      activeTab: 'astrology',
      activeSpreadId: null,
      selectedDeckCardId: null,
      astrologySection: section,
      selectedConstellationId: constellationId ?? state.selectedConstellationId,
    })),

  setAstrologySection: (section) =>
    set({
      astrologySection: section,
    }),

  setSelectedConstellationId: (id) =>
    set({
      selectedConstellationId: id,
    }),

  openSpread: (spreadId) =>
    set({
      activeTab: 'spreads',
      activeSpreadId: spreadId,
      selectedDeckCardId: null,
    }),

  closeActiveSpread: () =>
    set({
      activeSpreadId: null,
    }),

  openSpreadsWithCategory: (category) =>
    set({
      activeTab: 'spreads',
      activeSpreadId: null,
      spreadCategoryFilter: category,
    }),

  setSpreadCategoryFilter: (category) =>
    set({
      spreadCategoryFilter: category,
    }),

  openCardInDeck: (cardId) =>
    set({
      activeTab: 'deck',
      activeSpreadId: null,
      selectedDeckCardId: cardId,
    }),

  selectDeckCard: (cardId) =>
    set({
      selectedDeckCardId: cardId,
    }),
}));

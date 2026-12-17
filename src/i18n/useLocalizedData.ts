import { useMemo } from 'react';
import { useLanguage } from './LanguageProvider';
import {
  localizedCards,
  localizedMeanings,
  localizedSpreads,
  localizedSuitLabels,
  localizedZodiacText,
  localizedElementLabel,
  localizedRulingPlanet,
  localizedDailyPools,
  localizedRitualTips,
  localizedDoDont,
  localizedMagicBall,
  localizedLunarPhases,
} from './data';

export function useLocalizedData() {
  const { language } = useLanguage();

  const cards = useMemo(() => localizedCards(), [language]);
  const meanings = useMemo(() => localizedMeanings(), [language]);
  const spreads = useMemo(() => localizedSpreads(), [language]);
  const suitLabels = useMemo(() => localizedSuitLabels(), [language]);
  const dailyPools = useMemo(() => localizedDailyPools(), [language]);
  const ritualTips = useMemo(() => localizedRitualTips(), [language]);
  const doDont = useMemo(() => localizedDoDont(), [language]);
  const magicBall = useMemo(() => localizedMagicBall(), [language]);
  const lunarPhases = useMemo(() => localizedLunarPhases(), [language]);

  return {
    language,
    cards,
    meanings,
    spreads,
    suitLabels,
    dailyPools,
    ritualTips,
    doDont,
    magicBall,
    lunarPhases,
    zodiacText: (id: string) => localizedZodiacText(id),
    elementLabel: (element: string) => localizedElementLabel(element),
    rulingPlanet: (planet: string) => localizedRulingPlanet(planet),
  };
}

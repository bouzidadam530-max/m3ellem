import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';
import { Alert } from 'react-native';

const STORAGE_KEY = 'm3ellem.saved-craftsmen.v1';

type FavoritesContextValue = {
  favoriteIds: string[];
  isReady: boolean;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: PropsWithChildren) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    AsyncStorage.getItem(STORAGE_KEY)
      .then((savedValue) => {
        if (!isMounted) return;
        if (savedValue) {
          const parsedValue: unknown = JSON.parse(savedValue);
          if (Array.isArray(parsedValue) && parsedValue.every((item) => typeof item === 'string')) {
            setFavoriteIds(parsedValue);
          }
        }
        setIsReady(true);
      })
      .catch(() => {
        if (!isMounted) return;
        setIsReady(true);
        Alert.alert('Favoris indisponibles', 'Impossible de charger vos favoris sur cet appareil.');
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isReady) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds)).catch(() => {
      Alert.alert('Sauvegarde impossible', 'Vos favoris n’ont pas pu être enregistrés.');
    });
  }, [favoriteIds, isReady]);

  const isFavorite = useCallback((id: string) => favoriteIds.includes(id), [favoriteIds]);
  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((current) =>
      current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id],
    );
  }, []);

  const value = useMemo(
    () => ({ favoriteIds, isReady, isFavorite, toggleFavorite }),
    [favoriteIds, isReady, isFavorite, toggleFavorite],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider.');
  }
  return context;
}

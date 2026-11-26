import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { categories, filterCraftsmen } from '@/data/marketplace';
import { CraftsmanCard, SearchField } from '@/components/marketplace-ui';
import React, { useState } from 'react';
import {
  FlatList,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SearchScreen() {
  const colors = useColors();
  const styles = makeStyles(colors);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ q?: string; category?: string }>();
  const [query, setQuery] = useState(typeof params.q === 'string' ? params.q : '');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    typeof params.category === 'string' ? params.category : null,
  );
  const results = filterCraftsmen(query, selectedCategory);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior="padding"
      keyboardVerticalOffset={0}
    >
      <View style={[styles.screen, { paddingTop: Platform.OS === 'web' ? 67 : insets.top }]}>
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CraftsmanCard craftsman={item} />}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: Platform.OS === 'web' ? 104 : 98 + insets.bottom },
          ]}
          ListHeaderComponent={
            <View>
              <View style={styles.header}>
                <View style={styles.headingCopy}>
                  <Text style={styles.eyebrow}>M3ELLEM · RECHERCHE</Text>
                  <Text style={styles.title}>Qelleb 3la m3ellem</Text>
                  <Text style={styles.subtitle}>Un bon artisan, près de chez toi.</Text>
                </View>
                <View style={styles.headerIcon}>
                  <Ionicons name="search-outline" size={19} color={colors.primary} />
                </View>
              </View>
              <SearchField
                value={query}
                onChangeText={setQuery}
                placeholder="Métier, nom ou ville…"
                onSubmitEditing={() => Keyboard.dismiss()}
                autoFocus={false}
              />
              <Text style={styles.demoNotice}>
                Profils d’exemple — les vraies coordonnées seront ajoutées avant la mise en service.
              </Text>
              <View style={styles.filterHeader}>
                <Text style={styles.filterTitle}>Métiers</Text>
                <Text style={styles.resultsCount}>{results.length} artisans</Text>
              </View>
              <FlatList
                horizontal
                data={categories}
                keyExtractor={(item) => item.id}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipList}
                renderItem={({ item }) => {
                  const selected = selectedCategory === item.id;
                  return (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Filtrer par ${item.label}`}
                      testID={`search-filter-${item.id}`}
                      onPress={() => setSelectedCategory(selected ? null : item.id)}
                      style={({ pressed }) => [
                        styles.filterChip,
                        selected && styles.selectedChip,
                        pressed && styles.pressed,
                      ]}
                    >
                      <Text style={[styles.chipText, selected && styles.selectedChipText]}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                }}
              />
              <View style={styles.resultHeading}>
                <Text style={styles.resultTitle}>
                  {selectedCategory
                    ? categories.find((item) => item.id === selectedCategory)?.label
                    : query.trim()
                      ? 'Résultats'
                      : 'Tous les m3ellmin'}
                </Text>
                {selectedCategory || query ? (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => {
                      setQuery('');
                      setSelectedCategory(null);
                    }}
                    style={({ pressed }) => pressed && styles.pressed}
                  >
                    <Text style={styles.clearText}>Effacer</Text>
                  </Pressable>
                ) : null}
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <View style={styles.emptyIcon}>
                <Ionicons name="search-outline" size={26} color={colors.primary} />
              </View>
              <Text style={styles.emptyTitle}>Ma lqina 7tta wahed</Text>
              <Text style={styles.emptyCopy}>Essaie un autre métier, nom ou ville.</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setQuery('');
                  setSelectedCategory(null);
                  router.replace('/(tabs)/search');
                }}
                style={({ pressed }) => [styles.resetButton, pressed && styles.pressed]}
              >
                <Text style={styles.resetText}>Voir tous les artisans</Text>
              </Pressable>
            </View>
          }
          scrollEnabled
        />
      </View>
    </KeyboardAvoidingView>
  );
}

function makeStyles(colors: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    flex: { flex: 1 },
    screen: { flex: 1, backgroundColor: colors.background },
    listContent: {
      width: '100%',
      maxWidth: 560,
      alignSelf: 'center',
      paddingHorizontal: 20,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10,
      marginBottom: 18,
    },
    headingCopy: { flex: 1 },
    eyebrow: {
      marginBottom: 6,
      color: colors.primary,
      fontFamily: 'Inter_700Bold',
      fontSize: 10,
      letterSpacing: 1.25,
    },
    title: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 25,
      letterSpacing: -0.9,
    },
    subtitle: {
      marginTop: 4,
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 13,
    },
    headerIcon: {
      width: 43,
      height: 43,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.accent,
    },
    filterHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 22,
      marginBottom: 11,
    },
    demoNotice: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 10,
      lineHeight: 15,
      marginTop: 9,
    },
    filterTitle: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 15,
    },
    resultsCount: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_500Medium',
      fontSize: 12,
    },
    chipList: { gap: 8, paddingBottom: 3 },
    filterChip: {
      minHeight: 36,
      justifyContent: 'center',
      paddingHorizontal: 14,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
    },
    selectedChip: {
      borderColor: colors.primary,
      backgroundColor: colors.primary,
    },
    chipText: {
      color: colors.foreground,
      fontFamily: 'Inter_500Medium',
      fontSize: 12,
    },
    selectedChipText: { color: colors.primaryForeground },
    resultHeading: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 22,
      marginBottom: 12,
    },
    resultTitle: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 18,
    },
    clearText: {
      color: colors.primary,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 12,
    },
    empty: {
      alignItems: 'center',
      paddingHorizontal: 22,
      paddingTop: 44,
    },
    emptyIcon: {
      width: 58,
      height: 58,
      borderRadius: 20,
      backgroundColor: colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
    },
    emptyTitle: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 17,
    },
    emptyCopy: {
      marginTop: 7,
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 13,
      textAlign: 'center',
    },
    resetButton: {
      marginTop: 18,
      minHeight: 44,
      justifyContent: 'center',
      paddingHorizontal: 18,
      borderRadius: 14,
      backgroundColor: colors.accent,
    },
    resetText: {
      color: colors.primary,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 13,
    },
    pressed: { opacity: 0.75 },
  });
}

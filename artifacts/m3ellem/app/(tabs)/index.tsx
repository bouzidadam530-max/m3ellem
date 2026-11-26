import { useRouter } from 'expo-router';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { categories, filterCraftsmen } from '@/data/marketplace';
import {
  CategoryTile,
  CraftsmanCard,
  SearchField,
  SectionHeading,
} from '@/components/marketplace-ui';
import React, { useState } from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const colors = useColors();
  const styles = makeStyles(colors);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const filtered = filterCraftsmen(query);
  const localResults = query.trim()
    ? filtered
    : filtered.filter((craftsman) => craftsman.city === 'Khouribga');
  const featured = query.trim() ? localResults : localResults.slice(0, 4);

  const openSearch = (searchQuery = query) => {
    Keyboard.dismiss();
    router.push({
      pathname: '/(tabs)/search',
      params: searchQuery ? { q: searchQuery } : {},
    });
  };

  const openCategory = (categoryId: string) => {
    router.push({
      pathname: '/(tabs)/search',
      params: { category: categoryId },
    });
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding" keyboardVerticalOffset={0}>
      <View style={[styles.screen, { paddingTop: Platform.OS === 'web' ? 67 : insets.top }]}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: Platform.OS === 'web' ? 104 : 100 + insets.bottom },
          ]}
        >
          <View style={styles.brandRow}>
            <View style={styles.brand}>
              <Image source={require('../../assets/images/icon.png')} style={styles.brandIcon} />
              <View>
                <Text style={styles.brandName}>M3ellem</Text>
                <Text style={styles.brandTagline}>Khidma mzyana, bla t9il</Text>
              </View>
            </View>
          <View style={styles.locationPill}>
              <Ionicons name="location" size={14} color={colors.primary} />
              <Text style={styles.locationText}>Khouribga</Text>
            </View>
          </View>

          <View style={styles.intro}>
            <Text style={styles.greeting}>Salam</Text>
            <Text style={styles.headline}>Chno khassak ?</Text>
            <Text style={styles.introCopy}>L9a m3ellem mzyan qrib lik.</Text>
          </View>

          <SearchField
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() => openSearch(query)}
          />

          <View style={styles.categoryHeading}>
            <SectionHeading title="Chno lkhadma ?" action="Tout voir" onAction={() => openSearch('')} />
          </View>
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <CategoryTile
                key={category.id}
                category={category}
                onPress={() => openCategory(category.id)}
              />
            ))}
          </View>

          <View style={styles.promiseCard}>
            <View style={styles.promiseCopy}>
              <View style={styles.promiseLabel}>
                <Ionicons name="shield-checkmark-outline" size={14} color={colors.primaryForeground} />
                <Text style={styles.promiseLabelText}>M3ELLMin FI BLASTEK</Text>
              </View>
              <Text style={styles.promiseTitle}>Service mzyan.{'\n'}Bla stress.</Text>
              <Text style={styles.promiseSubtitle}>Artisans proches, contact direct.</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Parcourir les artisans"
                testID="home-browse-button"
                onPress={() => openSearch('')}
                style={({ pressed }) => [styles.promiseButton, pressed && styles.pressed]}
              >
                <Text style={styles.promiseButtonText}>Parcourir</Text>
                <Feather name="arrow-up-right" size={15} color={colors.primary} />
              </Pressable>
            </View>
            <View style={styles.promiseIllustration}>
              <View style={styles.illustrationCircle}>
                <Ionicons name="construct" size={43} color={colors.primaryForeground} />
              </View>
              <View style={styles.illustrationSpark}>
                <Ionicons name="sparkles" size={19} color={colors.primaryForeground} />
              </View>
            </View>
          </View>

          <View style={styles.prosHeading}>
            <SectionHeading
              title={query.trim() ? 'Résultats de recherche' : 'M3ellmin qrib lik'}
              action={query.trim() ? undefined : 'Tout voir'}
              onAction={() => openSearch('')}
            />
            {!query.trim() ? (
              <View style={styles.nearbyPill}>
                <View style={styles.liveDot} />
                <Text style={styles.nearbyText}>Profils d’exemple</Text>
              </View>
            ) : null}
          </View>
          {featured.length > 0 ? (
            featured.map((craftsman) => (
              <CraftsmanCard key={craftsman.id} craftsman={craftsman} />
            ))
          ) : (
            <View style={styles.noResults}>
              <Ionicons name="search-outline" size={23} color={colors.primary} />
              <Text style={styles.noResultsTitle}>Ma lqina 7tta wahed</Text>
              <Text style={styles.noResultsCopy}>Essaie un autre mot ou une autre ville.</Text>
            </View>
          )}
          {query.trim() && featured.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => openSearch(query)}
              style={({ pressed }) => [styles.allResultsButton, pressed && styles.pressed]}
            >
              <Text style={styles.allResultsText}>Voir les {filtered.length} résultats</Text>
              <Feather name="arrow-right" size={16} color={colors.primary} />
            </Pressable>
          ) : null}
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

function makeStyles(colors: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    flex: { flex: 1 },
    screen: { flex: 1, backgroundColor: colors.background },
    content: {
      width: '100%',
      maxWidth: 560,
      alignSelf: 'center',
      paddingHorizontal: 20,
    },
    brandRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 5,
      marginBottom: 23,
    },
    brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    brandIcon: { width: 38, height: 38, borderRadius: 13 },
    brandName: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 17,
      letterSpacing: -0.45,
    },
    brandTagline: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 10,
      marginTop: 2,
    },
    locationPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      minHeight: 34,
      paddingHorizontal: 10,
      borderRadius: 13,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
    },
    locationText: {
      color: colors.foreground,
      fontFamily: 'Inter_500Medium',
      fontSize: 11,
    },
    intro: { marginBottom: 17 },
    greeting: {
      color: colors.primary,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 14,
      marginBottom: 6,
    },
    headline: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 29,
      letterSpacing: -1.1,
    },
    introCopy: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 13,
      marginTop: 4,
    },
    categoryHeading: { marginTop: 26 },
    categoriesGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      paddingTop: 3,
    },
    promiseCard: {
      flexDirection: 'row',
      minHeight: 192,
      overflow: 'hidden',
      marginTop: 16,
      marginBottom: 27,
      borderRadius: 23,
      backgroundColor: colors.primary,
    },
    promiseCopy: {
      flex: 1.12,
      padding: 17,
      justifyContent: 'center',
    },
    promiseLabel: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    promiseLabelText: {
      color: colors.primaryForeground,
      fontFamily: 'Inter_700Bold',
      fontSize: 9,
      letterSpacing: 0.8,
    },
    promiseTitle: {
      marginTop: 10,
      color: colors.primaryForeground,
      fontFamily: 'Inter_700Bold',
      fontSize: 22,
      lineHeight: 27,
      letterSpacing: -0.7,
    },
    promiseSubtitle: {
      marginTop: 6,
      color: colors.primaryForeground,
      opacity: 0.86,
      fontFamily: 'Inter_400Regular',
      fontSize: 10,
    },
    promiseButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      alignSelf: 'flex-start',
      minHeight: 34,
      paddingHorizontal: 11,
      borderRadius: 11,
      backgroundColor: colors.primaryForeground,
      marginTop: 13,
    },
    promiseButtonText: {
      color: colors.primary,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 11,
    },
    promiseIllustration: {
      flex: 0.78,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
    illustrationCircle: {
      width: 91,
      height: 91,
      borderRadius: 32,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primaryOverlay,
      transform: [{ rotate: '-8deg' }],
    },
    illustrationSpark: { position: 'absolute', right: 18, top: 35 },
    prosHeading: { marginBottom: 3 },
    nearbyPill: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      gap: 6,
      paddingHorizontal: 9,
      paddingVertical: 6,
      borderRadius: 11,
      backgroundColor: colors.accent,
      marginTop: -6,
      marginBottom: 10,
    },
    liveDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: colors.primary,
    },
    nearbyText: {
      color: colors.primary,
      fontFamily: 'Inter_500Medium',
      fontSize: 10,
    },
    noResults: {
      alignItems: 'center',
      padding: 22,
      borderRadius: 18,
      backgroundColor: colors.muted,
      gap: 7,
    },
    noResultsTitle: {
      color: colors.foreground,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 14,
    },
    noResultsCopy: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 11,
      textAlign: 'center',
    },
    allResultsButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      minHeight: 46,
      marginTop: 2,
      borderRadius: 14,
      backgroundColor: colors.accent,
    },
    allResultsText: {
      color: colors.primary,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 12,
    },
    pressed: { opacity: 0.78, transform: [{ scale: 0.985 }] },
  });
}

import { useRouter } from 'expo-router';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { craftsmen } from '@/data/marketplace';
import { CraftsmanCard } from '@/components/marketplace-ui';
import { useFavorites } from '@/context/favorites-context';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const colors = useColors();
  const styles = makeStyles(colors);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { favoriteIds } = useFavorites();
  const favorites = craftsmen.filter((craftsman) => favoriteIds.includes(craftsman.id));

  return (
    <View style={[styles.screen, { paddingTop: Platform.OS === 'web' ? 67 : insets.top }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Platform.OS === 'web' ? 104 : 100 + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>M3ELLEM</Text>
            <Text style={styles.title}>Profil</Text>
          </View>
          <View style={styles.headerIcon}>
            <Feather name="user" size={19} color={colors.primary} />
          </View>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={27} color={colors.primary} />
          </View>
          <View style={styles.profileCopy}>
            <Text style={styles.profileName}>Mar7ba bik</Text>
            <Text style={styles.profileSubtitle}>Votre espace client M3ellem</Text>
          </View>
          <View style={styles.memberBadge}>
            <Ionicons name="leaf-outline" size={15} color={colors.primary} />
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoIcon}>
            <Ionicons name="heart-outline" size={20} color={colors.primary} />
          </View>
          <View style={styles.infoCopy}>
            <Text style={styles.infoTitle}>Mes favoris</Text>
            <Text style={styles.infoSubtitle}>
              {favorites.length} artisan{favorites.length === 1 ? '' : 's'} enregistré{favorites.length === 1 ? '' : 's'}
            </Text>
          </View>
        </View>

        {favorites.length > 0 ? (
          <View style={styles.favoritesSection}>
            <Text style={styles.sectionTitle}>M3ellmin li 3jbouk</Text>
            {favorites.map((craftsman) => (
              <CraftsmanCard key={craftsman.id} craftsman={craftsman} />
            ))}
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Ionicons name="heart-outline" size={24} color={colors.primary} />
            <Text style={styles.emptyTitle}>Garde tes artisans préférés</Text>
            <Text style={styles.emptyCopy}>
              Appuie sur le cœur d’un profil pour le retrouver ici.
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Découvrir les artisans"
              testID="profile-discover-craftsmen"
              onPress={() => router.push('/(tabs)/search')}
              style={({ pressed }) => [styles.discoverButton, pressed && styles.pressed]}
            >
              <Text style={styles.discoverText}>Découvrir les artisans</Text>
            </Pressable>
          </View>
        )}

        <View style={styles.helpCard}>
          <Ionicons name="chatbubble-ellipses-outline" size={18} color={colors.primary} />
          <Text style={styles.helpText}>
            Besoin d’aide ? Contacte directement le professionnel depuis son profil.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function makeStyles(colors: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: {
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
      marginBottom: 22,
    },
    eyebrow: {
      color: colors.primary,
      fontFamily: 'Inter_700Bold',
      fontSize: 10,
      letterSpacing: 1.25,
      marginBottom: 6,
    },
    title: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 25,
      letterSpacing: -0.8,
    },
    headerIcon: {
      width: 43,
      height: 43,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.accent,
    },
    profileCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 13,
      padding: 17,
      borderRadius: 22,
      backgroundColor: colors.accent,
      marginBottom: 15,
    },
    avatar: {
      width: 56,
      height: 56,
      borderRadius: 19,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
    profileCopy: { flex: 1 },
    profileName: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 17,
    },
    profileSubtitle: {
      marginTop: 4,
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 12,
    },
    memberBadge: {
      width: 32,
      height: 32,
      borderRadius: 12,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 15,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 23,
    },
    infoIcon: {
      width: 40,
      height: 40,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.accent,
    },
    infoCopy: { flex: 1 },
    infoTitle: {
      color: colors.foreground,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 14,
    },
    infoSubtitle: {
      marginTop: 3,
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 11,
    },
    favoritesSection: { marginBottom: 20 },
    sectionTitle: {
      marginBottom: 13,
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 18,
    },
    emptyCard: {
      alignItems: 'center',
      padding: 24,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
      marginBottom: 18,
    },
    emptyTitle: {
      marginTop: 12,
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 16,
      textAlign: 'center',
    },
    emptyCopy: {
      maxWidth: 270,
      marginTop: 7,
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 12,
      lineHeight: 18,
      textAlign: 'center',
    },
    discoverButton: {
      minHeight: 42,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 16,
      marginTop: 17,
      borderRadius: 14,
      backgroundColor: colors.accent,
    },
    discoverText: {
      color: colors.primary,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 12,
    },
    helpCard: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 10,
      padding: 15,
      borderRadius: 17,
      backgroundColor: colors.muted,
    },
    helpText: {
      flex: 1,
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 11,
      lineHeight: 17,
    },
    pressed: { opacity: 0.75 },
  });
}

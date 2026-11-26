import { useLocalSearchParams, useRouter } from 'expo-router';
import { Feather, FontAwesome, Ionicons } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { findCraftsman, getCategoryLabel } from '@/data/marketplace';
import { openPhoneCall, openWhatsApp } from '@/components/marketplace-ui';
import { useFavorites } from '@/context/favorites-context';
import React from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CraftsmanDetailScreen() {
  const colors = useColors();
  const styles = makeStyles(colors);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const craftsman = findCraftsman(id);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!craftsman) {
    return (
      <View style={[styles.missing, { paddingTop: Platform.OS === 'web' ? 67 : insets.top }]}>
        <View style={styles.missingIcon}>
          <Ionicons name="person-outline" size={26} color={colors.primary} />
        </View>
        <Text style={styles.missingTitle}>Profil introuvable</Text>
        <Text style={styles.missingCopy}>Cet artisan n’est plus disponible.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/(tabs)')}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <Text style={styles.backText}>Retour à l’accueil</Text>
        </Pressable>
      </View>
    );
  }

  const saved = isFavorite(craftsman.id);

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 16 }}
      >
        <View style={styles.hero}>
          <Image source={craftsman.photo} style={styles.heroImage} resizeMode="cover" />
          <View style={styles.heroShade} />
          <View
            style={[
              styles.heroControls,
              { top: Platform.OS === 'web' ? 67 : insets.top + 12 },
            ]}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Retour"
              testID="craftsman-back"
              onPress={() => router.back()}
              style={({ pressed }) => [styles.roundButton, pressed && styles.pressed]}
            >
              <Feather name="arrow-left" size={20} color={colors.foreground} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={saved ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              testID="craftsman-favorite"
              onPress={() => toggleFavorite(craftsman.id)}
              style={({ pressed }) => [styles.roundButton, pressed && styles.pressed]}
            >
              <Ionicons
                name={saved ? 'heart' : 'heart-outline'}
                size={21}
                color={saved ? colors.primary : colors.foreground}
              />
            </Pressable>
          </View>
          <View style={styles.photoTag}>
            <Ionicons name="checkmark-circle" size={15} color={colors.primary} />
            <Text style={styles.photoTagText}>Profil d’exemple</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryPillText}>{getCategoryLabel(craftsman.categoryId)}</Text>
          </View>
          <Text style={styles.name}>{craftsman.name}</Text>
          <View style={styles.locationLine}>
            <Ionicons name="location-outline" size={16} color={colors.mutedForeground} />
            <Text style={styles.location}>{craftsman.city}, Maroc</Text>
            <View style={styles.ratingInline}>
              <Ionicons name="star" size={15} color={colors.star} />
              <Text style={styles.rating}>{craftsman.rating.toFixed(1)}</Text>
              <Text style={styles.reviewsCount}>({craftsman.reviewCount} avis)</Text>
            </View>
          </View>

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Feather name="briefcase" size={17} color={colors.primary} />
              <Text style={styles.statValue}>{craftsman.yearsExperience} ans</Text>
              <Text style={styles.statLabel}>d’expérience</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Ionicons name="cash-outline" size={19} color={colors.primary} />
              <Text style={styles.statValue}>{craftsman.startingPrice} DH</Text>
              <Text style={styles.statLabel}>prix de départ</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Ionicons name="star-outline" size={19} color={colors.primary} />
              <Text style={styles.statValue}>{craftsman.reviewCount}</Text>
              <Text style={styles.statLabel}>avis clients</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>À propos</Text>
            <Text style={styles.description}>{craftsman.description}</Text>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>Services & tarifs</Text>
              <Text style={styles.currency}>Prix en dirhams</Text>
            </View>
            <View style={styles.serviceList}>
              {craftsman.services.map((service, index) => (
                <View
                  key={service.name}
                  style={[
                    styles.serviceRow,
                    index < craftsman.services.length - 1 && styles.serviceDivider,
                  ]}
                >
                  <View style={styles.serviceDot} />
                  <Text style={styles.serviceName}>{service.name}</Text>
                  <Text style={styles.servicePrice}>{service.price} DH</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>Ses réalisations</Text>
              <Text style={styles.galleryCaption}>Quelques exemples</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.gallery}>
              {craftsman.gallery.map((image, index) => (
                <Image
                  key={`${craftsman.id}-gallery-${index}`}
                  source={image}
                  style={styles.galleryImage}
                  resizeMode="cover"
                  accessibilityLabel={`Réalisation ${index + 1} de ${craftsman.name}`}
                />
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>Avis des clients</Text>
              <View style={styles.reviewSummary}>
                <Ionicons name="star" size={14} color={colors.star} />
                <Text style={styles.reviewSummaryText}>{craftsman.rating.toFixed(1)}</Text>
              </View>
            </View>
            {craftsman.reviews.map((review) => (
              <View key={`${review.name}-${review.date}`} style={styles.reviewCard}>
                <View style={styles.reviewTop}>
                  <View style={styles.reviewAvatar}>
                    <Text style={styles.reviewInitial}>{review.name.slice(0, 1)}</Text>
                  </View>
                  <View style={styles.reviewPerson}>
                    <Text style={styles.reviewerName}>{review.name}</Text>
                    <Text style={styles.reviewMeta}>{review.city} · {review.date}</Text>
                  </View>
                  <View style={styles.reviewStars}>
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Ionicons key={star} name="star" size={11} color={colors.star} />
                    ))}
                  </View>
                </View>
                <Text style={styles.reviewText}>{review.text}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.contactBar,
          { paddingBottom: Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 12) },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Appeler ${craftsman.name}`}
          testID="call-craftsman"
          onPress={() => openPhoneCall(craftsman.phone)}
          style={({ pressed }) => [styles.callButton, pressed && styles.pressed]}
        >
          <Feather name="phone" size={17} color={colors.primary} />
          <Text style={styles.callText}>Appeler</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Écrire à ${craftsman.name} sur WhatsApp`}
          testID="detail-whatsapp"
          onPress={() =>
            openWhatsApp(
              craftsman.phone,
              craftsman.name,
              getCategoryLabel(craftsman.categoryId),
            )
          }
          style={({ pressed }) => [styles.whatsappButton, pressed && styles.pressed]}
        >
          <FontAwesome name="whatsapp" size={19} color={colors.primaryForeground} />
          <Text style={styles.whatsappText}>WhatsApp</Text>
        </Pressable>
      </View>
    </View>
  );
}

function makeStyles(colors: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    hero: { height: 340, position: 'relative', backgroundColor: colors.muted },
    heroImage: { width: '100%', height: '100%' },
    heroShade: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.scrim,
    },
    heroControls: {
      position: 'absolute',
      left: 20,
      right: 20,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    roundButton: {
      width: 42,
      height: 42,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background,
    },
    photoTag: {
      position: 'absolute',
      left: 20,
      bottom: 16,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 11,
      paddingVertical: 7,
      borderRadius: 12,
      backgroundColor: colors.background,
    },
    photoTagText: {
      color: colors.foreground,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 11,
    },
    content: {
      width: '100%',
      maxWidth: 560,
      alignSelf: 'center',
      paddingHorizontal: 20,
      paddingTop: 22,
    },
    categoryPill: {
      alignSelf: 'flex-start',
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 10,
      backgroundColor: colors.accent,
      marginBottom: 9,
    },
    categoryPillText: {
      color: colors.primary,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 11,
    },
    name: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 27,
      letterSpacing: -0.9,
    },
    locationLine: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      marginTop: 8,
      gap: 5,
    },
    location: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 12,
      marginRight: 8,
    },
    ratingInline: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    rating: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 12,
    },
    reviewsCount: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 11,
    },
    stats: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      paddingVertical: 18,
      marginTop: 20,
      borderRadius: 19,
      backgroundColor: colors.muted,
    },
    stat: { flex: 1, alignItems: 'center', gap: 4 },
    statValue: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 14,
      marginTop: 2,
    },
    statLabel: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 9,
    },
    statDivider: { width: 1, height: 36, backgroundColor: colors.border },
    section: { marginTop: 25 },
    sectionHeading: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12,
    },
    sectionTitle: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 18,
      letterSpacing: -0.35,
    },
    description: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 13,
      lineHeight: 21,
    },
    currency: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 10,
    },
    serviceList: {
      paddingHorizontal: 14,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: colors.border,
    },
    serviceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 54,
      gap: 10,
    },
    serviceDivider: { borderBottomWidth: 1, borderBottomColor: colors.border },
    serviceDot: {
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: colors.primary,
    },
    serviceName: {
      flex: 1,
      color: colors.foreground,
      fontFamily: 'Inter_500Medium',
      fontSize: 12,
    },
    servicePrice: {
      color: colors.primary,
      fontFamily: 'Inter_700Bold',
      fontSize: 12,
    },
    galleryCaption: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 10,
    },
    gallery: { gap: 10, paddingBottom: 3 },
    galleryImage: {
      width: 175,
      height: 125,
      borderRadius: 16,
      backgroundColor: colors.muted,
    },
    reviewSummary: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    reviewSummaryText: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 12,
    },
    reviewCard: {
      paddingVertical: 14,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    reviewTop: { flexDirection: 'row', alignItems: 'center', gap: 9 },
    reviewAvatar: {
      width: 36,
      height: 36,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.accent,
    },
    reviewInitial: {
      color: colors.primary,
      fontFamily: 'Inter_700Bold',
      fontSize: 14,
    },
    reviewPerson: { flex: 1 },
    reviewerName: {
      color: colors.foreground,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 12,
    },
    reviewMeta: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 10,
      marginTop: 3,
    },
    reviewStars: { flexDirection: 'row', gap: 1 },
    reviewText: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 12,
      lineHeight: 18,
      marginTop: 10,
      marginLeft: 45,
    },
    contactBar: {
      flexDirection: 'row',
      gap: 10,
      paddingHorizontal: 20,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      backgroundColor: colors.background,
    },
    callButton: {
      minHeight: 49,
      flex: 0.85,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: colors.primary,
      backgroundColor: colors.background,
    },
    callText: {
      color: colors.primary,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 13,
    },
    whatsappButton: {
      minHeight: 49,
      flex: 1.15,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      borderRadius: 15,
      backgroundColor: colors.primary,
    },
    whatsappText: {
      color: colors.primaryForeground,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 13,
    },
    missing: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 24,
      backgroundColor: colors.background,
    },
    missingIcon: {
      width: 60,
      height: 60,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 20,
      backgroundColor: colors.accent,
      marginBottom: 14,
    },
    missingTitle: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 19,
    },
    missingCopy: {
      marginTop: 6,
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 13,
    },
    backButton: {
      marginTop: 18,
      paddingHorizontal: 17,
      paddingVertical: 12,
      borderRadius: 13,
      backgroundColor: colors.accent,
    },
    backText: {
      color: colors.primary,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 13,
    },
    pressed: { opacity: 0.78, transform: [{ scale: 0.985 }] },
  });
}

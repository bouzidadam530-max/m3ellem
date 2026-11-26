import { FontAwesome, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { getCategoryLabel, type Category } from '@/data/marketplace';
import type { Craftsman } from '@/data/marketplace';
import { useFavorites } from '@/context/favorites-context';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

export function SearchField({
  value,
  onChangeText,
  placeholder = 'Chno khassak?',
  onSubmitEditing,
  autoFocus = false,
}: Pick<TextInputProps, 'value' | 'onChangeText' | 'onSubmitEditing' | 'autoFocus'> & {
  placeholder?: string;
}) {
  const colors = useColors();
  const styles = makeSearchStyles(colors);

  return (
    <View style={styles.searchShell}>
      <Ionicons name="search-outline" size={20} color={colors.primary} />
      <TextInput
        testID="craftsman-search-input"
        accessibilityLabel="Rechercher un artisan, un métier ou une ville"
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        placeholder={placeholder}
        placeholderTextColor={colors.mutedForeground}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        autoFocus={autoFocus}
        style={styles.searchInput}
      />
      {value ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Effacer la recherche"
          testID="clear-search"
          onPress={() => onChangeText?.('')}
          hitSlop={10}
        >
          <Ionicons name="close-circle" size={19} color={colors.mutedForeground} />
        </Pressable>
      ) : null}
    </View>
  );
}

export function CategoryTile({
  category,
  onPress,
}: {
  category: Category;
  onPress: () => void;
}) {
  const colors = useColors();
  const styles = makeCategoryStyles(colors);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Rechercher : ${category.label}`}
      testID={`category-${category.id}`}
      onPress={onPress}
      style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
    >
      <View style={styles.iconCircle}>
        <MaterialCommunityIcons name={category.icon} size={23} color={colors.primary} />
      </View>
      <Text numberOfLines={1} style={styles.label}>{category.label}</Text>
      <Text numberOfLines={1} style={styles.subtitle}>{category.subtitle}</Text>
    </Pressable>
  );
}

export async function openWhatsApp(phone: string, name: string, job: string) {
  if (!phone.trim()) {
    Alert.alert(
      'Profil de démonstration',
      'Ajoutez le vrai numéro WhatsApp du professionnel pour activer ce contact.',
    );
    return;
  }
  const message = encodeURIComponent(`Salam ${name}, je vous contacte pour ${job}.`);
  const url = `https://wa.me/${phone}?text=${message}`;
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert('WhatsApp indisponible', 'Vous pouvez appeler cet artisan directement.');
  }
}

export async function openPhoneCall(phone: string) {
  if (!phone.trim()) {
    Alert.alert(
      'Profil de démonstration',
      'Ajoutez le vrai numéro de téléphone du professionnel pour activer cet appel.',
    );
    return;
  }
  try {
    await Linking.openURL(`tel:+${phone}`);
  } catch {
    Alert.alert('Appel indisponible', 'Cet appareil ne peut pas passer un appel.');
  }
}

export function WhatsAppButton({
  craftsman,
  compact = false,
}: {
  craftsman: Craftsman;
  compact?: boolean;
}) {
  const colors = useColors();
  const styles = makeContactStyles(colors);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Contacter ${craftsman.name} sur WhatsApp`}
      testID={`whatsapp-${craftsman.id}`}
      onPress={() =>
        openWhatsApp(craftsman.phone, craftsman.name, getCategoryLabel(craftsman.categoryId))
      }
      style={({ pressed }) => [
        styles.whatsappButton,
        compact && styles.compactButton,
        pressed && styles.pressed,
      ]}
    >
      <FontAwesome name="whatsapp" size={compact ? 17 : 19} color={colors.primaryForeground} />
      <Text style={styles.whatsappText}>WhatsApp</Text>
    </Pressable>
  );
}

export function CraftsmanCard({ craftsman }: { craftsman: Craftsman }) {
  const colors = useColors();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();
  const styles = makeCraftsmanCardStyles(colors);

  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Voir le profil de ${craftsman.name}`}
        testID={`craftsman-card-${craftsman.id}`}
        onPress={() =>
          router.push({ pathname: '/craftsman/[id]', params: { id: craftsman.id } })
        }
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}
      >
        <Image source={craftsman.photo} style={styles.photo} resizeMode="cover" />
        <View style={styles.info}>
          <View style={styles.nameLine}>
            <Text numberOfLines={1} style={styles.name}>{craftsman.name}</Text>
          </View>
          <Text numberOfLines={1} style={styles.job}>{getCategoryLabel(craftsman.categoryId)}</Text>
          <View style={styles.metaLine}>
            <Ionicons name="location-outline" size={13} color={colors.mutedForeground} />
            <Text style={styles.metaText}>{craftsman.city}</Text>
            <Text style={styles.metaDot}>·</Text>
            <Ionicons name="star" size={13} color={colors.star} />
            <Text style={styles.rating}>{craftsman.rating.toFixed(1)}</Text>
            <Text style={styles.reviewCount}>({craftsman.reviewCount})</Text>
          </View>
          <Text style={styles.experience}>
            {craftsman.yearsExperience} ans d’expérience
          </Text>
          <Text style={styles.price}>
            Dès <Text style={styles.priceStrong}>{craftsman.startingPrice} DH</Text>
          </Text>
        </View>
      </Pressable>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isFavorite(craftsman.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          testID={`favorite-${craftsman.id}`}
          onPress={() => toggleFavorite(craftsman.id)}
          style={({ pressed }) => [styles.favoriteButton, pressed && styles.pressed]}
        >
          <Ionicons
            name={isFavorite(craftsman.id) ? 'heart' : 'heart-outline'}
            size={20}
            color={isFavorite(craftsman.id) ? colors.primary : colors.mutedForeground}
          />
        </Pressable>
        <WhatsAppButton craftsman={craftsman} compact />
      </View>
    </View>
  );
}

export function SectionHeading({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  const colors = useColors();
  return (
    <View style={sectionStyles.row}>
      <Text style={[sectionStyles.title, { color: colors.foreground }]}>{title}</Text>
      {action && onAction ? (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          hitSlop={8}
          style={({ pressed }) => pressed && { opacity: 0.65 }}
        >
          <Text style={[sectionStyles.action, { color: colors.primary }]}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const sectionStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 19,
    letterSpacing: -0.45,
  },
  action: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
  },
});

function makeSearchStyles(colors: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    searchShell: {
      minHeight: 54,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
      paddingHorizontal: 16,
      borderRadius: colors.radius,
      borderWidth: 1,
      borderColor: colors.input,
      backgroundColor: colors.card,
    },
    searchInput: {
      flex: 1,
      minHeight: 52,
      color: colors.foreground,
      fontFamily: 'Inter_400Regular',
      fontSize: 15,
      paddingVertical: 0,
    },
  });
}

function makeCategoryStyles(colors: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    tile: {
      flexBasis: '24%',
      maxWidth: '24%',
      alignItems: 'center',
      marginBottom: 15,
      paddingVertical: 4,
      gap: 4,
    },
    iconCircle: {
      width: 54,
      height: 54,
      borderRadius: 19,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.accent,
      marginBottom: 3,
    },
    label: {
      maxWidth: '100%',
      color: colors.foreground,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 11,
      textAlign: 'center',
    },
    subtitle: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 10,
      textAlign: 'center',
    },
    pressed: {
      opacity: 0.72,
      transform: [{ scale: 0.98 }],
    },
  });
}

function makeContactStyles(colors: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    whatsappButton: {
      minHeight: 48,
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      borderRadius: 15,
      backgroundColor: colors.primary,
      paddingHorizontal: 14,
    },
    compactButton: {
      minHeight: 36,
      flex: 0,
      borderRadius: 12,
      paddingHorizontal: 12,
      gap: 7,
    },
    whatsappText: {
      color: colors.primaryForeground,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 13,
    },
    pressed: {
      opacity: 0.78,
      transform: [{ scale: 0.98 }],
    },
  });
}

function makeCraftsmanCardStyles(colors: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 12,
      marginBottom: 12,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
    },
    main: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      minWidth: 0,
      gap: 12,
    },
    photo: {
      width: 86,
      height: 112,
      borderRadius: 15,
      backgroundColor: colors.muted,
    },
    info: {
      flex: 1,
      minWidth: 0,
      gap: 5,
    },
    nameLine: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    name: {
      flexShrink: 1,
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 14,
    },
    job: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_500Medium',
      fontSize: 11,
    },
    metaLine: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
    },
    metaText: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 10,
    },
    metaDot: {
      color: colors.mutedForeground,
      paddingHorizontal: 2,
      fontSize: 12,
    },
    rating: {
      color: colors.foreground,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 11,
    },
    reviewCount: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 10,
    },
    experience: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 10,
    },
    price: {
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 11,
    },
    priceStrong: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 13,
    },
    actions: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      marginLeft: 8,
    },
    favoriteButton: {
      width: 35,
      height: 35,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pressed: {
      opacity: 0.76,
    },
  });
}

import { useRouter } from 'expo-router';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function OrdersScreen() {
  const colors = useColors();
  const styles = makeStyles(colors);
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: Platform.OS === 'web' ? 67 : insets.top },
      ]}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>VOTRE ESPACE</Text>
            <Text style={styles.title}>Mes commandes</Text>
          </View>
          <View style={styles.headerIcon}>
            <Feather name="clipboard" size={19} color={colors.primary} />
          </View>
        </View>
        <View style={styles.emptyCard}>
          <View style={styles.illustration}>
            <Ionicons name="construct-outline" size={35} color={colors.primary} />
            <View style={styles.sparkle}><Ionicons name="sparkles" size={15} color={colors.primary} /></View>
          </View>
          <Text style={styles.emptyTitle}>Mazal ma 3andek 7tta commande</Text>
          <Text style={styles.emptyCopy}>
            Trouve un artisan et contacte-le directement par téléphone ou WhatsApp pour organiser ta prestation.
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Trouver un artisan"
            testID="orders-find-craftsman"
            onPress={() => router.push('/(tabs)/search')}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          >
            <Feather name="search" size={17} color={colors.primaryForeground} />
            <Text style={styles.primaryButtonText}>Trouver un artisan</Text>
          </Pressable>
        </View>
        <Text style={styles.note}>
          Les rendez-vous et paiements se font directement avec le professionnel.
        </Text>
      </View>
      <View style={{ height: Platform.OS === 'web' ? 84 : insets.bottom + 70 }} />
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
      flex: 1,
      paddingHorizontal: 20,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10,
      marginBottom: 26,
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
    emptyCard: {
      alignItems: 'center',
      borderRadius: 25,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
      paddingHorizontal: 25,
      paddingTop: 34,
      paddingBottom: 28,
    },
    illustration: {
      width: 86,
      height: 86,
      borderRadius: 29,
      backgroundColor: colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 19,
    },
    sparkle: { position: 'absolute', right: 11, top: 11 },
    emptyTitle: {
      color: colors.foreground,
      fontFamily: 'Inter_700Bold',
      fontSize: 18,
      textAlign: 'center',
    },
    emptyCopy: {
      marginTop: 10,
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 13,
      lineHeight: 20,
      textAlign: 'center',
    },
    primaryButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 9,
      minHeight: 48,
      marginTop: 22,
      paddingHorizontal: 20,
      borderRadius: 15,
      backgroundColor: colors.primary,
    },
    primaryButtonText: {
      color: colors.primaryForeground,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 14,
    },
    note: {
      paddingHorizontal: 22,
      paddingTop: 17,
      color: colors.mutedForeground,
      fontFamily: 'Inter_400Regular',
      fontSize: 11,
      lineHeight: 17,
      textAlign: 'center',
    },
    pressed: { opacity: 0.78, transform: [{ scale: 0.985 }] },
  });
}

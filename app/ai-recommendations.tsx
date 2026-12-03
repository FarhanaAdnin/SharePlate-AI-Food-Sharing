import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { COLORS } from '../constants/theme';

const API_URL = 'http://192.168.1.18:5001/recommendations';

const getUrgencyLabel = (score: number) => {
  if (score === 3) return 'High';
  if (score === 2) return 'Medium';
  return 'Low';
};

const MatchFactor = ({
  label,
  percentage,
}: {
  label: string;
  percentage: number;
}) => (
  <View style={styles.factorContainer}>
    <View style={styles.factorHeader}>
      <Text style={styles.factorLabel}>{label}</Text>
      <Text style={styles.factorPercent}>{percentage}%</Text>
    </View>

    <View style={styles.progressBarBg}>
      <View style={[styles.progressBarFill, { width: `${percentage}%` }]} />
    </View>
  </View>
);

const RecommendationCard = ({ item, matchScore }: any) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.recCard}
      onPress={() =>
        router.push({
          pathname: '/food-details/[id]',
          params: { id: item.id },
        })
      }
    >
      <Image source={{ uri: item.image }} style={styles.recImage} />

      <View style={styles.recOverlay} />

      <View style={styles.recContent}>
        <View style={styles.matchBadge}>
          <Ionicons name="sparkles" size={12} color="white" />
          <Text style={styles.matchBadgeText}>{matchScore}% Match</Text>
        </View>

        <View style={styles.recDetails}>
          <View>
            <Text style={styles.recName}>{item.name}</Text>
            <Text style={styles.recShop}>{item.shop}</Text>
            <Text style={styles.extraInfo}>
              {item.urgency} Urgency • {item.distance} km • Qty {item.quantity}
            </Text>
          </View>

          <View style={styles.arrowCircle}>
            <Feather name="arrow-right" size={16} color={COLORS.gray900} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function AIRecommendations() {
  const router = useRouter();

  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error('API request failed');
        }
        return res.json();
      })
      .then((data) => {
        console.log('API DATA:', data);

        if (!Array.isArray(data)) {
          setErrorMessage('API did not return recommendation list.');
          setLoading(false);
          return;
        }

        const mappedData = data.map((item: any, index: number) => ({
          id: item.food_id || index.toString(),

          name: item.food_name || 'Unknown Food',

          shop: item.donor_location || 'FoodShare Donor',

          image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',

          matchScore: Math.round(Number(item.topsis_score || 0) * 100),

          urgency: getUrgencyLabel(Number(item.urgency_score || 1)),

          distance: item.distance_km || 0,

          quantity: item.quantity || 0,
        }));

        setRecommendations(mappedData);
        setLoading(false);
      })
      .catch((error) => {
        console.log('API Error:', error);
        setErrorMessage('Cannot connect to AI Recommendation API.');
        setLoading(false);
      });
  }, []);

  const topMatch =
    recommendations.length > 0 ? recommendations[0].matchScore : 0;

  const avgScore =
    recommendations.length > 0
      ? Math.round(
          recommendations.reduce((sum, item) => sum + item.matchScore, 0) /
            recommendations.length
        )
      : 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color={COLORS.gray900} />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Ionicons name="sparkles" size={18} color={COLORS.primary} />
          <Text style={styles.headerTitle}>AI Matches</Text>
        </View>

        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.subHeader}>Personalized for you</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statIconBox}>
              <Ionicons name="hardware-chip" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.statLabel}>Top Match</Text>
            <Text style={styles.statValue}>{topMatch}%</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconBox, { backgroundColor: COLORS.blue50 }]}>
              <Feather name="trending-up" size={20} color={COLORS.secondary} />
            </View>
            <Text style={styles.statLabel}>Avg. Score</Text>
            <Text style={styles.statValue}>{avgScore}%</Text>
          </View>
        </View>

        <View style={styles.infoBox}>
          <View style={styles.infoHeader}>
            <Ionicons name="information-circle" size={20} color={COLORS.gray500} />
            <Text style={styles.infoTitle}>Smart Matching</Text>
          </View>

          <Text style={styles.infoDesc}>
            Our AI analyzes preference score, distance, urgency level, quantity,
            and food availability to recommend the best food matches.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Your Match Factors</Text>

        <View style={styles.factorsList}>
          <MatchFactor label="Preference Match" percentage={95} />
          <MatchFactor label="Proximity" percentage={88} />
          <MatchFactor label="Urgency (Expiry)" percentage={92} />
          <MatchFactor label="Availability" percentage={90} />
        </View>

        <Text style={styles.sectionTitle}>Top Matches for You</Text>

        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary} />
        ) : errorMessage ? (
          <Text style={styles.emptyText}>{errorMessage}</Text>
        ) : recommendations.length === 0 ? (
          <Text style={styles.emptyText}>No recommendation data found.</Text>
        ) : (
          <View style={styles.recList}>
            {recommendations.map((item) => (
              <RecommendationCard
                key={item.id}
                item={item}
                matchScore={item.matchScore}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray50,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.green50,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },

  scrollContent: {
    padding: 24,
    paddingTop: 8,
    paddingBottom: 40,
  },

  subHeader: {
    color: COLORS.gray500,
    fontSize: 14,
    marginBottom: 24,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.gray100,
  },

  statIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.green50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  statLabel: {
    fontSize: 12,
    color: COLORS.gray500,
    fontWeight: '600',
    marginBottom: 4,
  },

  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },

  infoBox: {
    backgroundColor: COLORS.gray50,
    padding: 16,
    borderRadius: 16,
    marginBottom: 32,
  },

  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },

  infoTitle: {
    fontWeight: 'bold',
    color: COLORS.gray900,
    fontSize: 14,
  },

  infoDesc: {
    fontSize: 13,
    color: COLORS.gray500,
    lineHeight: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray900,
    marginBottom: 16,
  },

  factorsList: {
    gap: 16,
    marginBottom: 32,
  },

  factorContainer: {
    marginBottom: 4,
  },

  factorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  factorLabel: {
    color: COLORS.gray500,
    fontWeight: '500',
    fontSize: 14,
  },

  factorPercent: {
    color: COLORS.gray900,
    fontWeight: 'bold',
    fontSize: 14,
  },

  progressBarBg: {
    height: 8,
    backgroundColor: COLORS.gray100,
    borderRadius: 4,
    overflow: 'hidden',
  },

  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.gray900,
    borderRadius: 4,
  },

  recList: {
    gap: 16,
  },

  recCard: {
    height: 200,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
  },

  recImage: {
    width: '100%',
    height: '100%',
  },

  recOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },

  recContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },

  matchBadge: {
    position: 'absolute',
    top: -140,
    right: 0,
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  matchBadgeText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },

  recDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },

  recName: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  recShop: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
  },

  extraInfo: {
    color: 'white',
    marginTop: 4,
    fontSize: 12,
  },

  arrowCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyText: {
    color: COLORS.gray500,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 20,
  },
});
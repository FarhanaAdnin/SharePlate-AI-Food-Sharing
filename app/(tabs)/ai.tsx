import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme';

const API_URL = 'http://192.168.1.18:5001/recommendations';

const getFoodImage = (foodName: string) => {
  const food = (foodName || '').toLowerCase();

  // Nasi Lemak / Rice
  if (
    food.includes('nasi lemak') ||
    food.includes('rice') ||
    food.includes('fried rice') ||
    food.includes('chicken rice') ||
    food.includes('jasmine rice')
  ) {
    return require('../../assets/images/nasi-lemak.jpg');
  }
  // Banana
  if (food.includes('banana')) {
    return 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e';
  }

  // Carrot
  if (food.includes('carrot')) {
    return 'https://images.unsplash.com/photo-1447175008436-170170753d51';
  }

  // Fruits
  if (
    food.includes('apple') ||
    food.includes('orange') ||
    food.includes('fruit')
  ) {
    return 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b';
  }

  // Vegetables
  if (
    food.includes('broccoli') ||
    food.includes('tomato') ||
    food.includes('cabbage') ||
    food.includes('vegetable')
  ) {
    return 'https://images.unsplash.com/photo-1540420773420-3366772f4999';
  }

  // Bread
  if (
    food.includes('bread') ||
    food.includes('wholemeal bread')
  ) {
    return 'https://images.unsplash.com/photo-1509440159596-0249088772ff';
  }

  // Cake
  if (
    food.includes('cake') ||
    food.includes('chocolate cake')
  ) {
    return 'https://images.unsplash.com/photo-1578985545062-69928b1d9587';
  }

  // Pastry / Croissant
  if (
    food.includes('pastry') ||
    food.includes('croissant')
  ) {
    return 'https://images.unsplash.com/photo-1555507036-ab1f4038808a';
  }

  // Sardine
  if (
    food.includes('sardine') ||
    food.includes('sardine can')
  ) {
    return 'https://images.unsplash.com/photo-1584269600519-1126c1d96425';
  }

  // Noodles
  if (
    food.includes('mee') ||
    food.includes('mee goreng') ||
    food.includes('noodle')
  ) {
    return 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624';
  }

  // Default
  return 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c';
};

const getUrgencyLabel = (score: number) => {
  if (score === 3) return 'High';
  if (score === 2) return 'Medium';
  return 'Low';
};

const getMatchLabel = (score: number) => {
  if (score >= 90) return 'Best Match';
  if (score >= 75) return 'Good Match';
  if (score >= 60) return 'Possible Match';
  return 'Low Priority';
};

const MatchFactor = ({ label, percentage }: any) => (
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

const RecommendationCard = ({ item }: any) => {
  const matchLabel = getMatchLabel(item.matchScore);

  return (
    <View style={styles.recCard}>

      <View style={styles.imageOverlay}>
        <View style={styles.matchBadge}>
          <Ionicons name="sparkles" size={13} color="white" />
          <Text style={styles.matchBadgeText}>
            {matchLabel} • {item.matchScore}%
          </Text>
        </View>
      </View>

      <Image
  source={
    typeof item.image === 'string'
      ? { uri: item.image }
      : item.image
  }
  style={styles.recImage}
  resizeMode="cover"
/>

      <View style={styles.cardBody}>
        <View style={styles.cardTitleRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.recName}>{item.name}</Text>
            <Text style={styles.recShop}>From {item.shop}</Text>
          </View>

          <View style={styles.scoreCircle}>
            <Text style={styles.scoreText}>{item.matchScore}%</Text>
          </View>
        </View>

        <View style={styles.badgeRow}>
          <View style={styles.smallBadge}>
            <Ionicons name="time-outline" size={13} color={COLORS.primary} />
            <Text style={styles.smallBadgeText}>{item.urgency} Urgency</Text>
          </View>

          <View style={styles.smallBadge}>
            <Ionicons name="location-outline" size={13} color={COLORS.primary} />
            <Text style={styles.smallBadgeText}>{item.distance} km</Text>
          </View>

          <View style={styles.smallBadge}>
            <Ionicons name="cube-outline" size={13} color={COLORS.primary} />
            <Text style={styles.smallBadgeText}>Qty {item.quantity}</Text>
          </View>
        </View>

        <View style={styles.reasonBox}>
          <Text style={styles.reasonTitle}>Why recommended?</Text>

          <View style={styles.reasonItem}>
            <Feather name="check-circle" size={14} color={COLORS.primary} />
            <Text style={styles.reasonText}>Prioritized based on expiry urgency</Text>
          </View>

          <View style={styles.reasonItem}>
            <Feather name="check-circle" size={14} color={COLORS.primary} />
            <Text style={styles.reasonText}>Nearby donor location</Text>
          </View>

          <View style={styles.reasonItem}>
            <Feather name="check-circle" size={14} color={COLORS.primary} />
            <Text style={styles.reasonText}>Available quantity supports redistribution</Text>
          </View>
        </View>

        <Text style={styles.aiScoreText}>
          AI Priority Score: {(item.matchScore / 100).toFixed(2)}
        </Text>
      </View>
    </View>
  );
};

export default function AIRecommendations() {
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
          setErrorMessage('API did not return a list of recommendations.');
          setLoading(false);
          return;
        }

        const mappedData = data.map((item: any, index: number) => ({
          id: item.food_id || index.toString(),
          name: item.food_name || 'Unknown Food',
          shop: item.donor_location || 'FoodShare Donor',
          image: getFoodImage(item.food_name || ''),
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
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>AI Matches</Text>
            <Text style={styles.headerSubtitle}>
              Ranked using Hybrid Recommendation + MCDA
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="sparkles" size={22} color={COLORS.primary} />
          </View>
        </View>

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
            <Text style={styles.infoTitle}>How AI Matching Works</Text>
          </View>

          <Text style={styles.infoDesc}>
            The AI ranks food based on preference match, distance, expiry urgency,
            and availability. Higher ranked food is shown first to reduce waste and
            speed up redistribution.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Match Factors</Text>

        <View style={styles.factorsList}>
          <MatchFactor label="Preference Match" percentage={95} />
          <MatchFactor label="Distance / Proximity" percentage={88} />
          <MatchFactor label="Expiry Urgency" percentage={92} />
          <MatchFactor label="Food Availability" percentage={90} />
        </View>

        <Text style={styles.sectionTitle}>Top Recommended Food</Text>

        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary} />
        ) : errorMessage ? (
          <Text style={styles.emptyText}>{errorMessage}</Text>
        ) : recommendations.length === 0 ? (
          <Text style={styles.emptyText}>No recommendation data found.</Text>
        ) : (
          <View style={styles.recList}>
            {recommendations.map((item) => (
              <RecommendationCard key={item.id} item={item} />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 110,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },

  headerSubtitle: {
    fontSize: 14,
    color: COLORS.gray500,
    marginTop: 6,
  },

  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.green50,
    alignItems: 'center',
    justifyContent: 'center',
  },

  recImage: {
  width: '100%',
  height: 220,
},
    
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.gray100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },

  statIconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.green50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  statLabel: {
    fontSize: 13,
    color: COLORS.gray500,
    fontWeight: '600',
  },

  statValue: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.gray900,
    marginTop: 4,
  },

  infoBox: {
    backgroundColor: COLORS.gray50,
    padding: 18,
    borderRadius: 20,
    marginBottom: 30,
  },

  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },

  infoTitle: {
    fontWeight: 'bold',
    color: COLORS.gray900,
    fontSize: 15,
  },

  infoDesc: {
    fontSize: 14,
    color: COLORS.gray500,
    lineHeight: 22,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.gray900,
    marginBottom: 16,
  },

  factorsList: {
    gap: 16,
    marginBottom: 34,
  },

  factorContainer: {
    marginBottom: 2,
  },

  factorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  factorLabel: {
    color: COLORS.gray500,
    fontWeight: '600',
    fontSize: 14,
  },

  factorPercent: {
    color: COLORS.gray900,
    fontWeight: 'bold',
    fontSize: 14,
  },

  progressBarBg: {
    height: 9,
    backgroundColor: COLORS.gray100,
    borderRadius: 8,
    overflow: 'hidden',
  },

  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.gray900,
    borderRadius: 8,
  },

  recList: {
    gap: 20,
  },

  recCard: {
    backgroundColor: COLORS.white,
    borderRadius: 26,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.gray100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },

  Image: {
    width: '100%',
    height: 180,
  },

  imageOverlay: {
    position: 'absolute',
    top: 14,
    right: 14,
  },

  matchBadge: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  matchBadgeText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },

  cardBody: {
    padding: 16,
  },

  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  recName: {
    color: COLORS.gray900,
    fontSize: 22,
    fontWeight: 'bold',
  },

  recShop: {
    color: COLORS.gray500,
    fontSize: 13,
    marginTop: 4,
    textTransform: 'uppercase',
    fontWeight: '600',
  },

  scoreCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.green50,
    alignItems: 'center',
    justifyContent: 'center',
  },

  scoreText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 15,
  },

  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
  },

  smallBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.gray50,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 14,
  },

  smallBadgeText: {
    fontSize: 12,
    color: COLORS.gray500,
    fontWeight: '600',
  },

  reasonBox: {
    backgroundColor: COLORS.gray50,
    borderRadius: 16,
    padding: 12,
    marginTop: 16,
  },

  reasonTitle: {
    fontWeight: 'bold',
    color: COLORS.gray900,
    marginBottom: 8,
  },

  reasonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },

  reasonText: {
    color: COLORS.gray500,
    fontSize: 13,
    flex: 1,
  },

  aiScoreText: {
    marginTop: 12,
    color: COLORS.gray500,
    fontSize: 12,
    fontWeight: '600',
  },

  emptyText: {
  color: COLORS.gray500,
  fontSize: 14,
  textAlign: 'center',
  marginTop: 20,
},
});
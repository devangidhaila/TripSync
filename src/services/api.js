import {
  DESTINATIONS,
  PACKAGES,
  MOCK_BOOKINGS,
  MOCK_REVIEWS,
  USER_MOCK_DATA,
  ADMIN_STATS,
  CATEGORIES,
  REGIONS,
  SEASONS,
} from './mockData.js';

// Simulated delay helper for smooth async UI loading state
const delay = (ms = 80) => new Promise((resolve) => setTimeout(resolve, ms));

// Normalization & Fuzzy matching helper
function normalizeStr(str) {
  if (!str) return '';
  return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

// Levenshtein distance for typo tolerance
function levenshteinDistance(s1, s2) {
  if (!s1 || !s2) return (s1 || s2 || '').length;
  const m = s1.length;
  const n = s2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}

// Check if query fuzzy matches target (handles common typos like "Mussorie" for "Mussoorie")
function isFuzzyMatch(query, target) {
  if (!query || !target) return false;
  const qNorm = normalizeStr(query);
  const tNorm = normalizeStr(target);

  if (tNorm.includes(qNorm) || qNorm.includes(tNorm)) return true;

  // If query is 4+ chars, allow 1-2 edit distance
  if (qNorm.length >= 4) {
    const dist = levenshteinDistance(qNorm, tNorm);
    const maxAllowed = qNorm.length >= 7 ? 2 : 1;
    if (dist <= maxAllowed) return true;

    // Check if any word in target matches
    const targetWords = target.toLowerCase().split(/\s+/);
    for (const word of targetWords) {
      const wNorm = normalizeStr(word);
      if (wNorm.length >= 4 && levenshteinDistance(qNorm, wNorm) <= maxAllowed) {
        return true;
      }
    }
  }

  return false;
}

export const travelApi = {
  // Destinations - STRICTLY India Only with Smart & Fuzzy Search
  getDestinations: async (filters = {}) => {
    await delay(80);
    const {
      category = 'all',
      region = 'all',
      season = 'All Seasons',
      maxBudget = null,
      searchQuery = '',
      popularityType = 'all',
    } = filters;

    // Enforce country === 'India'
    let results = DESTINATIONS.filter((d) => d.country === 'India');

    if (region && region !== 'all' && region !== 'All Regions') {
      results = results.filter(
        (d) => d.region && d.region.toLowerCase() === region.toLowerCase()
      );
    }

    if (category && category !== 'all' && category !== 'All Categories') {
      results = results.filter((d) => {
        const catLower = category.toLowerCase();
        const matchesCategory = d.category && d.category.toLowerCase() === catLower;
        const matchesTags = d.tags && d.tags.some((t) => t.toLowerCase().includes(catLower));
        return matchesCategory || matchesTags;
      });
    }

    if (popularityType && popularityType !== 'all') {
      if (popularityType === 'Hidden Gem' || popularityType === 'hidden') {
        results = results.filter((d) => d.hiddenGem === true);
      } else if (popularityType === 'Popular') {
        results = results.filter((d) => d.hiddenGem !== true);
      }
    }

    if (season && season !== 'All Seasons') {
      results = results.filter(
        (d) =>
          d.season &&
          (d.season.toLowerCase() === season.toLowerCase() ||
            d.season.toLowerCase() === 'all seasons')
      );
    }

    if (maxBudget) {
      results = results.filter(
        (d) => (d.estimatedBudget || d.priceFrom) <= maxBudget
      );
    }

    if (searchQuery && searchQuery.trim()) {
      const rawQuery = searchQuery.trim().toLowerCase();
      const queryTokens = rawQuery.split(/\s+/).filter(Boolean);

      results = results.filter((d) => {
        // Direct string match across core fields
        const nameMatch = d.name && (d.name.toLowerCase().includes(rawQuery) || isFuzzyMatch(rawQuery, d.name));
        const cityMatch = d.city && (d.city.toLowerCase().includes(rawQuery) || isFuzzyMatch(rawQuery, d.city));
        const stateMatch = d.state && (d.state.toLowerCase().includes(rawQuery) || isFuzzyMatch(rawQuery, d.state));
        const regionMatch = d.region && d.region.toLowerCase().includes(rawQuery);
        const categoryMatch = d.category && d.category.toLowerCase().includes(rawQuery);
        const taglineMatch = d.tagline && d.tagline.toLowerCase().includes(rawQuery);
        const descMatch = d.description && d.description.toLowerCase().includes(rawQuery);

        // Tags matching (e.g. "hill station", "hidden gem", "waterfall", "trekking")
        const tagMatch = d.tags && d.tags.some((t) => t.toLowerCase().includes(rawQuery) || isFuzzyMatch(rawQuery, t));

        // Hidden gem search term
        const hiddenGemQueryMatch =
          (rawQuery.includes('hidden') || rawQuery.includes('offbeat')) && d.hiddenGem;

        // Attractions match (both strings & objects)
        const attractionMatch =
          (d.attractions &&
            d.attractions.some((attr) =>
              typeof attr === 'string'
                ? attr.toLowerCase().includes(rawQuery) || isFuzzyMatch(rawQuery, attr)
                : attr.name && (attr.name.toLowerCase().includes(rawQuery) || isFuzzyMatch(rawQuery, attr.name))
            )) ||
          (d.popularAttractions &&
            d.popularAttractions.some((attr) =>
              (attr.name && (attr.name.toLowerCase().includes(rawQuery) || isFuzzyMatch(rawQuery, attr.name))) ||
              (attr.description && attr.description.toLowerCase().includes(rawQuery)) ||
              (attr.category && attr.category.toLowerCase().includes(rawQuery)) ||
              (attr.tag && attr.tag.toLowerCase().includes(rawQuery))
            ));

        // Activities match
        const activityMatch =
          d.activities &&
          d.activities.some(
            (act) =>
              (act.title && (act.title.toLowerCase().includes(rawQuery) || isFuzzyMatch(rawQuery, act.title))) ||
              (act.tag && act.tag.toLowerCase().includes(rawQuery))
          );

        // Multi-token match (e.g. "waterfalls near Mussoorie", "hill stations in Uttarakhand")
        const allTokensMatch = queryTokens.every((token) => {
          const matchInName = d.name && (d.name.toLowerCase().includes(token) || isFuzzyMatch(token, d.name));
          const matchInState = d.state && d.state.toLowerCase().includes(token);
          const matchInCat = d.category && d.category.toLowerCase().includes(token);
          const matchInTags = d.tags && d.tags.some((t) => t.toLowerCase().includes(token));
          const matchInDesc = d.description && d.description.toLowerCase().includes(token);
          const matchInAttrs =
            d.popularAttractions &&
            d.popularAttractions.some(
              (a) =>
                (a.name && a.name.toLowerCase().includes(token)) ||
                (a.category && a.category.toLowerCase().includes(token)) ||
                (a.description && a.description.toLowerCase().includes(token))
            );
          return matchInName || matchInState || matchInCat || matchInTags || matchInDesc || matchInAttrs;
        });

        return (
          nameMatch ||
          cityMatch ||
          stateMatch ||
          regionMatch ||
          categoryMatch ||
          taglineMatch ||
          descMatch ||
          tagMatch ||
          hiddenGemQueryMatch ||
          activityMatch ||
          attractionMatch ||
          allTokensMatch
        );
      });
    }

    return results;
  },

  getDestinationById: async (id) => {
    await delay(80);
    const dest = DESTINATIONS.find((d) => d.id === id && d.country === 'India');
    if (!dest) throw new Error('Indian Destination not found');
    return dest;
  },

  // Smart Trip Recommendation Engine (India Only)
  getSmartRecommendations: async ({ budget, duration, interest, region }) => {
    await delay(100);
    let results = DESTINATIONS.filter((d) => d.country === 'India');

    if (budget && Number(budget) > 0) {
      results = results.filter(
        (d) => (d.estimatedBudget || d.priceFrom) <= Number(budget)
      );
    }

    if (region && region !== 'all' && region !== 'All Regions') {
      results = results.filter(
        (d) => d.region && d.region.toLowerCase() === region.toLowerCase()
      );
    }

    if (interest && interest !== 'all' && interest !== 'Any') {
      const interestLower = interest.toLowerCase();
      results = results.filter((d) => {
        const catMatch = d.category && d.category.toLowerCase().includes(interestLower);
        const descMatch = d.description && d.description.toLowerCase().includes(interestLower);
        const tagsMatch = d.tags && d.tags.some((t) => t.toLowerCase().includes(interestLower));
        const actMatch =
          d.activities &&
          d.activities.some((a) => a.tag.toLowerCase().includes(interestLower) || a.title.toLowerCase().includes(interestLower));
        return catMatch || descMatch || tagsMatch || actMatch;
      });
    }

    // Sort by rating and popularity
    return results.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
  },

  // Packages (All linked to Indian destinations)
  getPackages: async (destinationId = null) => {
    await delay(80);
    if (destinationId) {
      return PACKAGES.filter((p) => p.destinationId === destinationId);
    }
    return PACKAGES;
  },

  getPackageById: async (id) => {
    await delay(80);
    const pkg = PACKAGES.find((p) => p.id === id);
    if (!pkg) throw new Error('Package not found');
    return pkg;
  },

  // Reviews
  getReviews: async (destinationId = null) => {
    await delay(80);
    if (destinationId) {
      return MOCK_REVIEWS.filter((r) => r.destinationId === destinationId);
    }
    return MOCK_REVIEWS;
  },

  // Bookings
  getUserBookings: async () => {
    await delay(80);
    return MOCK_BOOKINGS;
  },

  // Profile & Stats
  getUserProfile: async () => {
    await delay(80);
    return USER_MOCK_DATA;
  },

  getAdminStats: async () => {
    await delay(80);
    return ADMIN_STATS;
  },

  getCategories: () => CATEGORIES,
  getRegions: () => REGIONS,
  getSeasons: () => SEASONS,
};

export default travelApi;

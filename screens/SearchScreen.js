import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  FlatList,
  SafeAreaView
} from 'react-native';

// Mock trending topics
const trendingTopics = [
  '#ReactNative', '#Photography', '#Travel', '#Coding', '#Nature', '#Food', '#Art', '#Music'
];

// Mock search results
const mockSearchResults = [
  {
    id: '1',
    type: 'user',
    username: 'john_doe',
    avatar: require('../assets/IMG_0783-scaled.jpeg'),
    followers: '2.4K',
    verified: true
  },
  {
    id: '2',
    type: 'user',
    username: 'sarah_wilson',
    avatar: require('../assets/IMG_0785-scaled.jpeg'),
    followers: '1.8K',
    verified: false
  },
  {
    id: '3',
    type: 'post',
    username: 'travel_enthusiast',
    avatar: require('../assets/IMG_0795-scaled.jpeg'),
    image: require('../assets/IMG_0796-scaled.jpeg'),
    caption: 'Amazing mountain views! #travel #nature',
    likes: 156
  }
];

export default function SearchScreen({ navigation, route }) {
  const [searchText, setSearchText] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (route.params?.query) {
      setSearchText(route.params.query);
      performSearch(route.params.query);
    }
  }, [route.params?.query]);

  const performSearch = (query) => {
    if (query.trim()) {
      setIsSearching(true);
      // Simulate search delay
      setTimeout(() => {
        setSearchResults(mockSearchResults);
        setIsSearching(false);
      }, 500);
    } else {
      setSearchResults([]);
    }
  };

  const handleSearch = () => {
    performSearch(searchText);
  };

  const renderTrendingItem = (topic, index) => (
    <TouchableOpacity 
      key={index} 
      style={styles.trendingItem}
      onPress={() => {
        setSearchText(topic);
        performSearch(topic);
      }}
    >
      <Text style={styles.trendingText}>{topic}</Text>
    </TouchableOpacity>
  );

  const renderSearchResult = ({ item }) => {
    if (item.type === 'user') {
      return (
        <TouchableOpacity 
          style={styles.userResult}
          onPress={() => navigation.navigate('UserProfile', { username: item.username })}
        >
          <Image source={item.avatar} style={styles.resultAvatar} />
          <View style={styles.userResultInfo}>
            <View style={styles.usernameRow}>
              <Text style={styles.resultUsername}>{item.username}</Text>
              {item.verified && <Text style={styles.verifiedBadge}>✓</Text>}
            </View>
            <Text style={styles.followersText}>{item.followers} followers</Text>
          </View>
          <TouchableOpacity style={styles.followButton}>
            <Text style={styles.followButtonText}>Follow</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      );
    } else {
      return (
        <TouchableOpacity 
          style={styles.postResult}
          onPress={() => navigation.navigate('PostDetail', { post: item })}
        >
          <Image source={item.image} style={styles.resultPostImage} />
          <View style={styles.postResultInfo}>
            <Text style={styles.resultUsername}>{item.username}</Text>
            <Text style={styles.resultCaption} numberOfLines={2}>{item.caption}</Text>
            <Text style={styles.resultLikes}>{item.likes} likes</Text>
          </View>
        </TouchableOpacity>
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search posts, users, hashtags..."
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
          autoFocus={!route.params?.query}
        />
        <TouchableOpacity 
          style={styles.searchButton}
          onPress={handleSearch}
        >
          <Text style={styles.searchIcon}>⌕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        {!isSearching && searchResults.length === 0 && (
          <>
            {/* Trending Topics */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Trending</Text>
              <View style={styles.trendingGrid}>
                {trendingTopics.map(renderTrendingItem)}
              </View>
            </View>

            {/* Recent Searches */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent</Text>
              <View style={styles.recentContainer}>
                <Text style={styles.emptyText}>No recent searches</Text>
              </View>
            </View>
          </>
        )}

        {isSearching && (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Searching...</Text>
          </View>
        )}

        {!isSearching && searchResults.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Results</Text>
            <FlatList
              data={searchResults}
              renderItem={renderSearchResult}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    marginRight: 15,
  },
  backIcon: {
    fontSize: 24,
    color: '#333',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  placeholder: {
    width: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 10,
  },
  searchButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 20,
  },
  searchIcon: {
    color: '#fff',
    fontSize: 16,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  trendingGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  trendingItem: {
    backgroundColor: '#007bff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    margin: 5,
  },
  trendingText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  recentContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyText: {
    color: '#666',
    fontSize: 16,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    color: '#666',
    fontSize: 16,
  },
  userResult: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  resultAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  userResultInfo: {
    flex: 1,
    marginLeft: 15,
  },
  usernameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resultUsername: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  verifiedBadge: {
    color: '#007bff',
    marginLeft: 5,
    fontSize: 16,
  },
  followersText: {
    color: '#666',
    fontSize: 14,
    marginTop: 2,
  },
  followButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  followButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  postResult: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  resultPostImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  postResultInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  resultCaption: {
    color: '#333',
    fontSize: 14,
    marginTop: 2,
  },
  resultLikes: {
    color: '#666',
    fontSize: 12,
    marginTop: 4,
  },
});
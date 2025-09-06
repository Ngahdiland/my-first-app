import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  FlatList
} from 'react-native';

// Mock user data
const userData = {
  username: 'diland_ngah',
  name: 'Ngah Diland',
  avatar: require('../assets/IMG_0783-scaled.jpeg'),
  bio: 'Social media enthusiast | Photography lover | Tech geek 📱✨',
  posts: 156,
  followers: 2400,
  following: 892,
  isFollowing: false,
  isOwnProfile: true
};

// Mock user posts
const userPosts = [
  {
    id: '1',
    image: require('../assets/IMG_0784-scaled.jpeg'),
    likes: 124,
    comments: 23
  },
  {
    id: '2',
    image: require('../assets/IMG_0785-scaled.jpeg'),
    likes: 89,
    comments: 12
  },
  {
    id: '3',
    image: require('../assets/IMG_0794-scaled.jpeg'),
    likes: 256,
    comments: 45
  },
  {
    id: '4',
    image: require('../assets/IMG_0795-scaled.jpeg'),
    likes: 178,
    comments: 31
  },
  {
    id: '5',
    image: require('../assets/IMG_0796-scaled.jpeg'),
    likes: 203,
    comments: 18
  },
  {
    id: '6',
    image: require('../assets/IMG_0783-scaled.jpeg'),
    likes: 145,
    comments: 27
  },
  {
    id: '7',
    image: require('../assets/IMG_0784-scaled.jpeg'),
    likes: 312,
    comments: 56
  },
  {
    id: '8',
    image: require('../assets/IMG_0785-scaled.jpeg'),
    likes: 267,
    comments: 43
  },
  {
    id: '9',
    image: require('../assets/IMG_0794-scaled.jpeg'),
    likes: 189,
    comments: 29
  },
  {
    id: '10',
    image: require('../assets/IMG_0795-scaled.jpeg'),
    likes: 234,
    comments: 38
  },
  {
    id: '11',
    image: require('../assets/IMG_0796-scaled.jpeg'),
    likes: 156,
    comments: 22
  },
  {
    id: '12',
    image: require('../assets/IMG_0783-scaled.jpeg'),
    likes: 298,
    comments: 47
  }
];

export default function ProfileScreen({ navigation, route }) {
  const [user, setUser] = useState(userData);
  const [posts, setPosts] = useState(userPosts);
  const [activeTab, setActiveTab] = useState('posts');

  // If viewing another user's profile
  const username = route?.params?.username;
  const isOwnProfile = !username || username === user.username;

  const handleFollow = () => {
    setUser(prev => ({
      ...prev,
      isFollowing: !prev.isFollowing,
      followers: prev.isFollowing ? prev.followers - 1 : prev.followers + 1
    }));
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const renderPost = ({ item }) => (
    <TouchableOpacity 
      style={styles.gridItem}
      onPress={() => navigation.navigate('PostDetail', { post: item })}
    >
      <Image source={item.image} style={styles.gridImage} />
      <View style={styles.postOverlay}>
        <View style={styles.postStats}>
          <Text style={styles.postStatText}>♥ {item.likes}</Text>
          <Text style={styles.postStatText}>◯ {item.comments}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        {!isOwnProfile && (
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
        )}
        <Text style={styles.headerTitle}>
          {isOwnProfile ? 'Profile' : `@${username}`}
        </Text>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Image source={user.avatar} style={styles.profileAvatar} />
          <Text style={styles.profileName}>{user.name}</Text>
          <Text style={styles.profileUsername}>@{user.username}</Text>
          <Text style={styles.profileBio}>{user.bio}</Text>
          
          {/* Stats */}
          <View style={styles.profileStats}>
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{formatNumber(user.posts)}</Text>
              <Text style={styles.statLabel}>Posts</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.statItem}
              onPress={() => navigation.navigate('FollowersList', { username: user.username })}
            >
              <Text style={styles.statNumber}>{formatNumber(user.followers)}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.statItem}
              onPress={() => navigation.navigate('FollowingList', { username: user.username })}
            >
              <Text style={styles.statNumber}>{formatNumber(user.following)}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </TouchableOpacity>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            {isOwnProfile ? (
              <>
                <TouchableOpacity 
                  style={styles.editProfileButton}
                  onPress={() => navigation.navigate('EditProfile')}
                >
                  <Text style={styles.editProfileText}>Edit Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.shareProfileButton}>
                  <Text style={styles.shareProfileText}>Share Profile</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity 
                  style={[styles.followButton, user.isFollowing && styles.followingButton]}
                  onPress={handleFollow}
                >
                  <Text style={[styles.followButtonText, user.isFollowing && styles.followingButtonText]}>
                    {user.isFollowing ? 'Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.messageButton}>
                  <Text style={styles.messageButtonText}>Message</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'posts' && styles.activeTab]}
            onPress={() => setActiveTab('posts')}
          >
            <Text style={[styles.tabText, activeTab === 'posts' && styles.activeTabText]}>
              Posts
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'tagged' && styles.activeTab]}
            onPress={() => setActiveTab('tagged')}
          >
            <Text style={[styles.tabText, activeTab === 'tagged' && styles.activeTabText]}>
              Tagged
            </Text>
          </TouchableOpacity>
        </View>

        {/* Posts Grid */}
        {activeTab === 'posts' && (
          <View style={styles.postsGrid}>
            <FlatList
              data={posts}
              renderItem={renderPost}
              keyExtractor={(item) => item.id}
              numColumns={3}
              scrollEnabled={false}
              columnWrapperStyle={styles.row}
            />
          </View>
        )}

        {activeTab === 'tagged' && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No tagged posts yet</Text>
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
  menuButton: {
    padding: 5,
  },
  menuIcon: {
    fontSize: 20,
    color: '#333',
  },
  content: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  profileAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  profileUsername: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  profileBio: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  profileStats: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
    marginHorizontal: 20,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  editProfileButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 25,
  },
  editProfileText: {
    color: '#333',
    fontWeight: 'bold',
  },
  shareProfileButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  shareProfileText: {
    color: '#333',
    fontWeight: 'bold',
  },
  followButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 25,
  },
  followButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  followingButton: {
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  followingButtonText: {
    color: '#333',
  },
  messageButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  messageButtonText: {
    color: '#333',
    fontWeight: 'bold',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#007bff',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
  },
  activeTabText: {
    color: '#007bff',
    fontWeight: 'bold',
  },
  postsGrid: {
    padding: 2,
  },
  row: {
    justifyContent: 'space-around',
  },
  gridItem: {
    width: '32%',
    aspectRatio: 1,
    margin: 2,
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: '100%',
    borderRadius: 5,
  },
  postOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0,
    borderRadius: 5,
  },
  postStats: {
    flexDirection: 'row',
    gap: 15,
  },
  postStatText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    color: '#666',
    fontSize: 16,
  },
});
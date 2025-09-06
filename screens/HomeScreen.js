import React, { useState } from 'react';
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

// Mock data for posts
const mockPosts = [
  {
    id: '1',
    username: 'john_doe',
    avatar: require('../assets/IMG_0783-scaled.jpeg'),
    image: require('../assets/IMG_0784-scaled.jpeg'),
    caption: 'Beautiful sunset at the beach! 🌅 #nature #photography',
    likes: 124,
    comments: 23,
    timeAgo: '2h',
    isLiked: false
  },
  {
    id: '2',
    username: 'sarah_wilson',
    avatar: require('../assets/IMG_0785-scaled.jpeg'),
    image: require('../assets/IMG_0794-scaled.jpeg'),
    caption: 'Coffee and coding session ☕️ #developer #lifestyle',
    likes: 89,
    comments: 12,
    timeAgo: '4h',
    isLiked: true
  },
  {
    id: '3',
    username: 'travel_enthusiast',
    avatar: require('../assets/IMG_0795-scaled.jpeg'),
    image: require('../assets/IMG_0796-scaled.jpeg'),
    caption: 'Exploring the mountains today! Amazing views 🏔️ #travel #adventure',
    likes: 256,
    comments: 45,
    timeAgo: '6h',
    isLiked: false
  },
  {
    id: '4',
    username: 'photo_master',
    avatar: require('../assets/IMG_0783-scaled.jpeg'),
    image: require('../assets/IMG_0785-scaled.jpeg'),
    caption: 'Golden hour magic ✨ Perfect lighting for portraits #photography #goldenhour',
    likes: 342,
    comments: 67,
    timeAgo: '8h',
    isLiked: true
  },
  {
    id: '5',
    username: 'adventure_seeker',
    avatar: require('../assets/IMG_0794-scaled.jpeg'),
    image: require('../assets/IMG_0783-scaled.jpeg'),
    caption: 'Weekend hiking adventures! Nothing beats fresh mountain air 🏔️ #hiking #nature',
    likes: 198,
    comments: 34,
    timeAgo: '12h',
    isLiked: false
  },
  {
    id: '6',
    username: 'city_explorer',
    avatar: require('../assets/IMG_0796-scaled.jpeg'),
    image: require('../assets/IMG_0794-scaled.jpeg'),
    caption: 'Urban photography session in the heart of the city 🏙️ #urban #streetphotography',
    likes: 156,
    comments: 28,
    timeAgo: '1d',
    isLiked: false
  },
  {
    id: '7',
    username: 'nature_lover',
    avatar: require('../assets/IMG_0785-scaled.jpeg'),
    image: require('../assets/IMG_0795-scaled.jpeg'),
    caption: 'Morning dew on fresh leaves 🍃 Nature never fails to amaze me #nature #macro',
    likes: 278,
    comments: 52,
    timeAgo: '1d',
    isLiked: true
  },
  {
    id: '8',
    username: 'sunset_chaser',
    avatar: require('../assets/IMG_0795-scaled.jpeg'),
    image: require('../assets/IMG_0796-scaled.jpeg'),
    caption: 'Another breathtaking sunset! Every day brings new colors 🌅 #sunset #colors',
    likes: 423,
    comments: 89,
    timeAgo: '2d',
    isLiked: false
  }
];

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState(mockPosts);
  const [searchText, setSearchText] = useState('');

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked, 
            likes: post.isLiked ? post.likes - 1 : post.likes + 1 
          }
        : post
    ));
  };

  const navigateToPost = (post) => {
    navigation.navigate('PostDetail', { post });
  };

  const navigateToProfile = (username) => {
    navigation.navigate('UserProfile', { username });
  };

  const renderPost = ({ item }) => (
    <View style={styles.postContainer}>
      {/* Post Header */}
      <View style={styles.postHeader}>
        <TouchableOpacity 
          style={styles.userSection}
          onPress={() => navigateToProfile(item.username)}
        >
          <Image source={item.avatar} style={styles.avatar} />
          <View style={styles.userInfo}>
            <Text style={styles.username}>{item.username}</Text>
            <Text style={styles.timeAgo}>{item.timeAgo}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.moreButton}>
          <Text style={styles.moreText}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* Post Image */}
      <TouchableOpacity onPress={() => navigateToPost(item)}>
        <Image source={item.image} style={styles.postImage} />
      </TouchableOpacity>

      {/* Post Actions */}
      <View style={styles.postActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleLike(item.id)}
        >
          <Text style={[styles.actionIcon, item.isLiked && styles.likedIcon]}>
            {item.isLiked ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigateToPost(item)}
        >
          <Text style={styles.actionIcon}>◯</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>⤴</Text>
        </TouchableOpacity>
      </View>

      {/* Post Stats */}
      <View style={styles.postStats}>
        <Text style={styles.likesText}>{item.likes} likes</Text>
        <TouchableOpacity onPress={() => navigateToPost(item)}>
          <Text style={styles.commentsText}>{item.comments} comments</Text>
        </TouchableOpacity>
      </View>

      {/* Post Caption */}
      <TouchableOpacity 
        style={styles.captionContainer}
        onPress={() => navigateToPost(item)}
      >
        <Text style={styles.captionUsername}>{item.username}</Text>
        <Text style={styles.captionText}> {item.caption}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>SocialBrowse</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity 
            style={styles.headerIcon}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Text style={styles.iconText}>⚬</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Text style={styles.iconText}>⋯</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search posts, users, hashtags..."
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={() => navigation.navigate('Search', { query: searchText })}
        />
        <TouchableOpacity 
          style={styles.searchButton}
          onPress={() => navigation.navigate('Search', { query: searchText })}
        >
          <Text style={styles.searchIcon}>⌕</Text>
        </TouchableOpacity>
      </View>

      {/* Posts Feed */}
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        style={styles.feedContainer}
      />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  headerIcon: {
    marginLeft: 15,
  },
  iconText: {
    fontSize: 20,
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
  feedContainer: {
    flex: 1,
  },
  feedContent: {
    paddingBottom: 100,
  },
  postContainer: {
    backgroundColor: '#fff',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  userInfo: {
    marginLeft: 10,
  },
  username: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  timeAgo: {
    color: '#666',
    fontSize: 12,
  },
  moreButton: {
    padding: 5,
  },
  moreText: {
    fontSize: 20,
    color: '#666',
  },
  postImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  postActions: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  actionButton: {
    marginRight: 15,
  },
  actionIcon: {
    fontSize: 24,
  },
  likedIcon: {
    color: '#ff3040',
  },
  postStats: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginBottom: 5,
  },
  likesText: {
    fontWeight: 'bold',
    marginRight: 15,
  },
  commentsText: {
    color: '#666',
  },
  captionContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  captionUsername: {
    fontWeight: 'bold',
  },
  captionText: {
    flex: 1,
  },
});
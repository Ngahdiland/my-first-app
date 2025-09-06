import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

// Mock comments data
const mockComments = [
  {
    id: '1',
    username: 'alice_wonder',
    avatar: require('../assets/IMG_0783-scaled.jpeg'),
    comment: 'Amazing shot! 📸',
    timeAgo: '2h',
    likes: 12
  },
  {
    id: '2',
    username: 'bob_photographer',
    avatar: require('../assets/IMG_0785-scaled.jpeg'),
    comment: 'The lighting is perfect! What camera did you use?',
    timeAgo: '1h',
    likes: 8
  },
  {
    id: '3',
    username: 'nature_lover',
    avatar: require('../assets/IMG_0795-scaled.jpeg'),
    comment: 'This makes me want to travel! 🌍',
    timeAgo: '45m',
    likes: 5
  }
];

export default function PostDetailScreen({ navigation, route }) {
  const { post } = route.params;
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likes, setLikes] = useState(post.likes);
  const [comments, setComments] = useState(mockComments);
  const [newComment, setNewComment] = useState('');

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now().toString(),
        username: 'your_username',
        avatar: require('../assets/IMG_0783-scaled.jpeg'),
        comment: newComment.trim(),
        timeAgo: 'now',
        likes: 0
      };
      setComments([...comments, comment]);
      setNewComment('');
    }
  };

  const handleCommentLike = (commentId) => {
    setComments(comments.map(comment => 
      comment.id === commentId 
        ? { ...comment, likes: comment.likes + 1 }
        : comment
    ));
  };

  const renderComment = (comment) => (
    <View key={comment.id} style={styles.commentItem}>
      <TouchableOpacity onPress={() => navigation.navigate('UserProfile', { username: comment.username })}>
        <Image source={comment.avatar} style={styles.commentAvatar} />
      </TouchableOpacity>
      <View style={styles.commentContent}>
        <View style={styles.commentBubble}>
          <TouchableOpacity onPress={() => navigation.navigate('UserProfile', { username: comment.username })}>
            <Text style={styles.commentUsername}>{comment.username}</Text>
          </TouchableOpacity>
          <Text style={styles.commentText}>{comment.comment}</Text>
        </View>
        <View style={styles.commentActions}>
          <Text style={styles.commentTime}>{comment.timeAgo}</Text>
          <TouchableOpacity onPress={() => handleCommentLike(comment.id)}>
            <Text style={styles.commentLikes}>{comment.likes} likes</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.replyText}>Reply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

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
        <Text style={styles.headerTitle}>Post</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Text style={styles.shareIcon}>⤴</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView style={styles.scrollContent}>
          {/* Post */}
          <View style={styles.postContainer}>
            {/* Post Header */}
            <View style={styles.postHeader}>
              <TouchableOpacity 
                style={styles.userSection}
                onPress={() => navigation.navigate('UserProfile', { username: post.username })}
              >
                <Image source={post.avatar} style={styles.avatar} />
                <View style={styles.userInfo}>
                  <Text style={styles.username}>{post.username}</Text>
                  <Text style={styles.timeAgo}>{post.timeAgo}</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity style={styles.moreButton}>
                <Text style={styles.moreText}>⋯</Text>
              </TouchableOpacity>
            </View>

            {/* Post Image */}
            <Image source={post.image} style={styles.postImage} />

            {/* Post Actions */}
            <View style={styles.postActions}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={handleLike}
              >
                <Text style={[styles.actionIcon, isLiked && styles.likedIcon]}>
                  {isLiked ? '♥' : '♡'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionIcon}>◯</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionIcon}>⤴</Text>
              </TouchableOpacity>
            </View>

            {/* Post Stats */}
            <View style={styles.postStats}>
              <Text style={styles.likesText}>{likes} likes</Text>
            </View>

            {/* Post Caption */}
            <View style={styles.captionContainer}>
              <TouchableOpacity onPress={() => navigation.navigate('UserProfile', { username: post.username })}>
                <Text style={styles.captionUsername}>{post.username}</Text>
              </TouchableOpacity>
              <Text style={styles.captionText}> {post.caption}</Text>
            </View>
          </View>

          {/* Comments Section */}
          <View style={styles.commentsSection}>
            <Text style={styles.commentsTitle}>Comments ({comments.length})</Text>
            {comments.map(renderComment)}
          </View>
        </ScrollView>

        {/* Comment Input */}
        <View style={styles.commentInputContainer}>
          <Image source={require('../assets/IMG_0783-scaled.jpeg')} style={styles.inputAvatar} />
          <TextInput
            style={styles.commentInput}
            placeholder="Add a comment..."
            value={newComment}
            onChangeText={setNewComment}
            multiline
          />
          <TouchableOpacity 
            style={[styles.postButton, newComment.trim() && styles.postButtonActive]}
            onPress={handleAddComment}
            disabled={!newComment.trim()}
          >
            <Text style={[styles.postButtonText, newComment.trim() && styles.postButtonTextActive]}>
              Post
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
  shareButton: {
    padding: 5,
  },
  shareIcon: {
    fontSize: 20,
    color: '#333',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    flex: 1,
  },
  postContainer: {
    backgroundColor: '#fff',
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
    height: 400,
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
    paddingHorizontal: 15,
    marginBottom: 5,
  },
  likesText: {
    fontWeight: 'bold',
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
  commentsSection: {
    padding: 15,
  },
  commentsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  commentItem: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  commentContent: {
    flex: 1,
  },
  commentBubble: {
    backgroundColor: '#f0f0f0',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  commentUsername: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#333',
  },
  commentText: {
    fontSize: 14,
    color: '#333',
    marginTop: 2,
  },
  commentActions: {
    flexDirection: 'row',
    marginTop: 5,
    paddingLeft: 12,
  },
  commentTime: {
    fontSize: 12,
    color: '#666',
    marginRight: 15,
  },
  commentLikes: {
    fontSize: 12,
    color: '#666',
    marginRight: 15,
  },
  replyText: {
    fontSize: 12,
    color: '#007bff',
    fontWeight: 'bold',
  },
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  inputAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  commentInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    maxHeight: 100,
    fontSize: 16,
  },
  postButton: {
    marginLeft: 10,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  postButtonActive: {
    backgroundColor: '#007bff',
  },
  postButtonText: {
    color: '#ccc',
    fontWeight: 'bold',
  },
  postButtonTextActive: {
    color: '#fff',
  },
});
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

// Mock notifications data
const mockNotifications = [
  {
    id: '1',
    type: 'like',
    user: {
      username: 'alice_wonder',
      avatar: require('../assets/IMG_0783-scaled.jpeg')
    },
    post: {
      image: require('../assets/IMG_0784-scaled.jpeg')
    },
    message: 'liked your photo',
    timeAgo: '2m',
    isRead: false
  },
  {
    id: '2',
    type: 'comment',
    user: {
      username: 'bob_photographer',
      avatar: require('../assets/IMG_0785-scaled.jpeg')
    },
    post: {
      image: require('../assets/IMG_0794-scaled.jpeg')
    },
    message: 'commented on your photo',
    timeAgo: '5m',
    isRead: false
  },
  {
    id: '3',
    type: 'follow',
    user: {
      username: 'nature_lover',
      avatar: require('../assets/IMG_0795-scaled.jpeg')
    },
    message: 'started following you',
    timeAgo: '1h',
    isRead: true
  },
  {
    id: '4',
    type: 'like',
    user: {
      username: 'travel_enthusiast',
      avatar: require('../assets/IMG_0796-scaled.jpeg')
    },
    post: {
      image: require('../assets/IMG_0783-scaled.jpeg')
    },
    message: 'liked your photo',
    timeAgo: '2h',
    isRead: true
  },
  {
    id: '5',
    type: 'mention',
    user: {
      username: 'photo_guru',
      avatar: require('../assets/IMG_0784-scaled.jpeg')
    },
    post: {
      image: require('../assets/IMG_0785-scaled.jpeg')
    },
    message: 'mentioned you in a comment',
    timeAgo: '3h',
    isRead: true
  }
];

export default function NotificationsScreen({ navigation }) {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [activeTab, setActiveTab] = useState('all');

  const markAsRead = (notificationId) => {
    setNotifications(notifications.map(notification => 
      notification.id === notificationId 
        ? { ...notification, isRead: true }
        : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => 
      ({ ...notification, isRead: true })
    ));
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'like':
        return '♥';
      case 'comment':
        return '◯';
      case 'follow':
        return '👤';
      case 'mention':
        return '@';
      default:
        return '•';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'like':
        return '#ff3040';
      case 'comment':
        return '#007bff';
      case 'follow':
        return '#28a745';
      case 'mention':
        return '#ffc107';
      default:
        return '#666';
    }
  };

  const handleNotificationPress = (notification) => {
    markAsRead(notification.id);
    
    if (notification.type === 'follow') {
      navigation.navigate('UserProfile', { username: notification.user.username });
    } else if (notification.post) {
      navigation.navigate('PostDetail', { post: notification.post });
    }
  };

  const renderNotification = ({ item }) => (
    <TouchableOpacity 
      style={[styles.notificationItem, !item.isRead && styles.unreadNotification]}
      onPress={() => handleNotificationPress(item)}
    >
      <View style={styles.notificationContent}>
        <Image source={item.user.avatar} style={styles.userAvatar} />
        
        <View style={styles.notificationText}>
          <Text style={styles.notificationMessage}>
            <Text style={styles.username}>{item.user.username}</Text>
            <Text style={styles.message}> {item.message}</Text>
          </Text>
          <Text style={styles.timeAgo}>{item.timeAgo}</Text>
        </View>

        <View style={styles.notificationRight}>
          <View style={[styles.typeIcon, { backgroundColor: getNotificationColor(item.type) }]}>
            <Text style={styles.typeIconText}>{getNotificationIcon(item.type)}</Text>
          </View>
          
          {item.post && (
            <Image source={item.post.image} style={styles.postThumbnail} />
          )}
        </View>
      </View>
      
      {!item.isRead && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );

  const filteredNotifications = activeTab === 'unread' 
    ? notifications.filter(n => !n.isRead)
    : notifications;

  const unreadCount = notifications.filter(n => !n.isRead).length;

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
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity 
          style={styles.markAllButton}
          onPress={markAllAsRead}
        >
          <Text style={styles.markAllText}>Mark all</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'all' && styles.activeTab]}
          onPress={() => setActiveTab('all')}
        >
          <Text style={[styles.tabText, activeTab === 'all' && styles.activeTabText]}>
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'unread' && styles.activeTab]}
          onPress={() => setActiveTab('unread')}
        >
          <Text style={[styles.tabText, activeTab === 'unread' && styles.activeTabText]}>
            Unread {unreadCount > 0 && `(${unreadCount})`}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Notifications List */}
      {filteredNotifications.length > 0 ? (
        <FlatList
          data={filteredNotifications}
          renderItem={renderNotification}
          keyExtractor={(item) => item.id}
          style={styles.notificationsList}
          contentContainerStyle={styles.notificationsContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>
            {activeTab === 'unread' ? 'No unread notifications' : 'No notifications yet'}
          </Text>
          <Text style={styles.emptyStateSubtext}>
            {activeTab === 'unread' 
              ? 'All caught up!' 
              : 'When someone likes or comments on your posts, you\'ll see it here.'
            }
          </Text>
        </View>
      )}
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
  markAllButton: {
    padding: 5,
  },
  markAllText: {
    color: '#007bff',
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
  notificationsList: {
    flex: 1,
  },
  notificationItem: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    position: 'relative',
  },
  unreadNotification: {
    backgroundColor: '#f8f9ff',
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  notificationText: {
    flex: 1,
    marginLeft: 12,
  },
  notificationMessage: {
    fontSize: 15,
    lineHeight: 20,
  },
  username: {
    fontWeight: 'bold',
    color: '#333',
  },
  message: {
    color: '#333',
  },
  timeAgo: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  notificationRight: {
    alignItems: 'center',
    marginLeft: 10,
  },
  typeIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  typeIconText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  postThumbnail: {
    width: 40,
    height: 40,
    borderRadius: 5,
  },
  unreadDot: {
    position: 'absolute',
    right: 15,
    top: 15,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007bff',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptyStateSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  notificationsContent: {
    paddingBottom: 100,
  },
});
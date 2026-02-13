import React from 'react';
import { View, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import { MotiView } from 'moti';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FloatingBottomBar from '../components/FloatingBottomBar';

const HomeScreen = () => {
  const posts = [
    {
      id: 1,
      community: 'c/buildingpublic',
      author: 'Nikhila Shah',
      time: '7h',
      title: 'Fintech GTO Validation Session',
      content:
        'We have a Demo Day in 2 weeks and our pitch deck needs work. Looking for founders/investors who can provide.',
      replies: 26,
      likes: 12,
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    {
      id: 2,
      community: 'c/buildingpublic',
      author: 'Akash Agarwal',
      time: '7h',
      title: 'Our team just closed a $2M seed round',
      content:
        'Started this journey 2 years ago with just an idea. Now we are a team of 5, closed our seed round and launching next month.',
      replies: 26,
      likes: 12,
      avatar: 'https://i.pravatar.cc/150?img=2',
    },
    {
      id: 3,
      community: 'c/buildingpublic',
      author: 'Nikhila Shah',
      time: '7h',
      title: 'Just finished setting up my new home office!',
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=250&fit=crop',
      replies: 26,
      likes: 12,
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
  ];

  const PostItem = ({ post, index }) => (
    <MotiView
      from={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 400, delay: index * 100 }}
    >
      <View style={styles.post}>
        <View style={styles.postHeader}>
          <Image source={{ uri: post.avatar }} style={styles.avatar} />
          <View style={styles.postInfo}>
            <Text style={styles.community}>{post.community}</Text>
            <Text style={styles.authorTime}>{post.author} - {post.time}</Text>
          </View>
        </View>

        <Text style={styles.postTitle}>{post.title}</Text>
        {!!post.content && <Text style={styles.postContent}>{post.content}</Text>}

        {post.image && <Image source={{ uri: post.image }} style={styles.postImage} />}

        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionBtn}>
            <MaterialCommunityIcons name="heart-outline" size={21} color="#E6E8EC" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <MaterialCommunityIcons name="comment-outline" size={21} color="#E6E8EC" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <MaterialCommunityIcons name="repeat" size={21} color="#E6E8EC" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <MaterialCommunityIcons name="send-outline" size={20} color="#E6E8EC" />
          </TouchableOpacity>
        </View>

        <Text style={styles.stats}>{post.replies} replies - {post.likes} likes</Text>
      </View>
    </MotiView>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialCommunityIcons name="menu" size={22} color="#ffffff" />
        </TouchableOpacity>
        <TouchableOpacity>
          <MaterialCommunityIcons name="magnify" size={22} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        renderItem={({ item, index }) => <PostItem post={item} index={index} />}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.feedContent}
      />

      <FloatingBottomBar activeTab="Home" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#333333',
  },
  feedContent: {
    paddingBottom: 120,
  },
  post: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#333333',
  },
  postHeader: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  postInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  community: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  authorTime: {
    color: '#999999',
    fontSize: 11,
    marginTop: 2,
  },
  postTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
  },
  postContent: {
    color: '#cccccc',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 10,
  },
  postImage: {
    width: '100%',
    height: 180,
    borderRadius: 6,
    marginBottom: 10,
  },
  actions: {
    flexDirection: 'row',
    marginVertical: 8,
  },
  actionBtn: {
    paddingRight: 20,
  },
  stats: {
    color: '#666666',
    fontSize: 11,
    marginTop: 4,
  },
});

export default HomeScreen;

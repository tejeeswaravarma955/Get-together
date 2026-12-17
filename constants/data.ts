export const DUMMY_USER = {
  id: '1',
  name: 'Rahul Sharma',
  nickname: 'Rocket',
  email: 'rahul.sharma@email.com',
  phone: '+91 98765 43210',
  avatar: 'https://i.pravatar.cc/150?u=rahul',
  college: 'Delhi University',
  branch: 'Computer Science',
  section: 'A',
  passoutYear: 2020,
  city: 'Mumbai',
  friendshipScore: 2840,
  streak: 12,
  memoriesCount: 47,
  friendsCount: 156,
  activityScore: 890,
  groupRank: 3,
};

export const DUMMY_FRIENDS = [
  { id: '2', name: 'Priya Patel', nickname: 'Pri', avatar: 'https://i.pravatar.cc/150?u=priya', city: 'Mumbai', college: 'Delhi University', branch: 'Computer Science', section: 'A', passoutYear: 2020, mutualFriends: 23, isOnline: true, friendshipScore: 2150 },
  { id: '3', name: 'Amit Singh', nickname: 'Sunny', avatar: 'https://i.pravatar.cc/150?u=amit', city: 'Pune', college: 'Delhi University', branch: 'Computer Science', section: 'A', passoutYear: 2020, mutualFriends: 18, isOnline: false, friendshipScore: 1920 },
  { id: '4', name: 'Neha Gupta', nickname: 'Nehu', avatar: 'https://i.pravatar.cc/150?u=neha', city: 'Bangalore', college: 'Delhi University', branch: 'Computer Science', section: 'B', passoutYear: 2020, mutualFriends: 15, isOnline: true, friendshipScore: 1780 },
  { id: '5', name: 'Vikram Joshi', nickname: 'Vicky', avatar: 'https://i.pravatar.cc/150?u=vikram', city: 'Mumbai', college: 'Delhi University', branch: 'Electrical', section: 'A', passoutYear: 2019, mutualFriends: 31, isOnline: false, friendshipScore: 2450 },
  { id: '6', name: 'Ananya Reddy', nickname: 'Anu', avatar: 'https://i.pravatar.cc/150?u=ananya', city: 'Hyderabad', college: 'Delhi University', branch: 'Computer Science', section: 'A', passoutYear: 2020, mutualFriends: 12, isOnline: true, friendshipScore: 1640 },
  { id: '7', name: 'Rohit Verma', nickname: 'Ro', avatar: 'https://i.pravatar.cc/150?u=rohit', city: 'Delhi', college: 'Delhi University', branch: 'Mechanical', section: 'C', passoutYear: 2019, mutualFriends: 27, isOnline: true, friendshipScore: 2100 },
  { id: '8', name: 'Kavita Das', nickname: 'Kavi', avatar: 'https://i.pravatar.cc/150?u=kavita', city: 'Kolkata', college: 'Delhi University', branch: 'Computer Science', section: 'A', passoutYear: 2020, mutualFriends: 9, isOnline: false, friendshipScore: 1390 },
];

export const DUMMY_POSTS = [
  { id: 'p1', userId: '2', userName: 'Priya Patel', userNickname: 'Pri', userAvatar: 'https://i.pravatar.cc/150?u=priya', type: 'happy', content: 'Finally got my dream job at Google! 🎉 #Achievement', time: '2h ago', reactions: { likes: 45, loves: 32, wow: 12 }, comments: 18 },
  { id: 'p2', userId: '3', userName: 'Amit Singh', userNickname: 'Sunny', userAvatar: 'https://i.pravatar.cc/150?u=amit', type: 'memory', content: 'Throwback to our college fest 2019! Best days ever 🎸', image: 'https://picsum.photos/400/300?random=1', time: '5h ago', reactions: { likes: 67, loves: 89, wow: 23 }, comments: 34 },
  { id: 'p3', userId: '5', userName: 'Vikram Joshi', userNickname: 'Vicky', userAvatar: 'https://i.pravatar.cc/150?u=vikram', type: 'happy', content: 'Just got married to the love of my life! ❤️ #NewChapter', image: 'https://picsum.photos/400/300?random=2', time: '1d ago', reactions: { likes: 234, loves: 189, wow: 56 }, comments: 78 },
  { id: 'p4', userId: '6', userName: 'Ananya Reddy', userNickname: 'Anu', userAvatar: 'https://i.pravatar.cc/150?u=ananya', type: 'happy', content: 'Bought my first car! 🚗 Hard work pays off', image: 'https://picsum.photos/400/300?random=3', time: '2d ago', reactions: { likes: 89, loves: 45, wow: 34 }, comments: 23 },
  { id: 'p5', userId: '4', userName: 'Neha Gupta', userNickname: 'Nehu', userAvatar: 'https://i.pravatar.cc/150?u=neha', type: 'memory', content: 'Miss those days in the library pretending to study 😂', image: 'https://picsum.photos/400/300?random=4', time: '3d ago', reactions: { likes: 156, loves: 78, wow: 45 }, comments: 56 },
  { id: 'p6', userId: '7', userName: 'Rohit Verma', userNickname: 'Ro', userAvatar: 'https://i.pravatar.cc/150?u=rohit', type: 'happy', content: 'Salary hike alert! 🚀 Promoted to Senior Manager', time: '4d ago', reactions: { likes: 112, loves: 67, wow: 89 }, comments: 45 },
];

export const DUMMY_MEMORIES = [
  { id: 'm1', type: 'photo', title: 'College Farewell 2020', image: 'https://picsum.photos/400/400?random=10', date: 'Mar 2020', friends: ['Priya', 'Amit', 'Neha', 'Vikram'], liked: true },
  { id: 'm2', type: 'photo', title: 'Goa Trip - Best Vacation Ever', image: 'https://picsum.photos/400/400?random=11', date: 'Dec 2019', friends: ['Priya', 'Amit', 'Rohit'], liked: false },
  { id: 'm3', type: 'photo', title: 'Tech Fest Champions', image: 'https://picsum.photos/400/400?random=12', date: 'Nov 2019', friends: ['Vikram', 'Neha', 'Kavita'], liked: true },
  { id: 'm4', type: 'photo', title: 'Birthday Surprise for Priya', image: 'https://picsum.photos/400/400?random=13', date: 'Oct 2019', friends: ['Priya', 'Amit', 'Rohit', 'Neha'], liked: false },
  { id: 'm5', type: 'photo', title: 'Late Night Chai Sessions', image: 'https://picsum.photos/400/400?random=14', date: 'Sep 2019', friends: ['Amit', 'Vikram'], liked: true },
];

export const DUMMY_GAMES = [
  { id: 'g1', title: 'Movie Battle', description: 'Which movie is better?', teamA: { name: 'Phoenix', members: ['Priya', 'Amit', 'Neha'], score: 0 }, teamB: { name: 'Dragons', members: ['Vikram', 'Ananya', 'Rohit'], score: 0 }, status: 'active' },
  { id: 'g2', title: 'Roast Battle', description: 'Funniest roast wins!', teamA: { name: 'Comets', members: ['Priya', 'Vikram'], score: 5 }, teamB: { name: 'Meteors', members: ['Amit', 'Neha'], score: 3 }, status: 'completed' },
  { id: 'g3', title: 'Rapid Fire', description: 'Answer fast!', teamA: { name: 'Titans', members: ['Rohit', 'Kavita'], score: 8 }, teamB: { name: 'Legends', members: ['Ananya', 'Priya'], score: 6 }, status: 'active' },
];

export const DUMMY_RANKINGS = [
  { id: '1', name: 'Rahul Sharma', nickname: 'Rocket', avatar: 'https://i.pravatar.cc/150?u=rahul', score: 2840, rank: 1, streak: 12 },
  { id: '5', name: 'Vikram Joshi', nickname: 'Vicky', avatar: 'https://i.pravatar.cc/150?u=vikram', score: 2450, rank: 2, streak: 8 },
  { id: '2', name: 'Priya Patel', nickname: 'Pri', avatar: 'https://i.pravatar.cc/150?u=priya', score: 2150, rank: 3, streak: 10 },
  { id: '7', name: 'Rohit Verma', nickname: 'Ro', avatar: 'https://i.pravatar.cc/150?u=rohit', score: 2100, rank: 4, streak: 6 },
  { id: '3', name: 'Amit Singh', nickname: 'Sunny', avatar: 'https://i.pravatar.cc/150?u=amit', score: 1920, rank: 5, streak: 7 },
  { id: '4', name: 'Neha Gupta', nickname: 'Nehu', avatar: 'https://i.pravatar.cc/150?u=neha', score: 1780, rank: 6, streak: 5 },
  { id: '6', name: 'Ananya Reddy', nickname: 'Anu', avatar: 'https://i.pravatar.cc/150?u=ananya', score: 1640, rank: 7, streak: 4 },
  { id: '8', name: 'Kavita Das', nickname: 'Kavi', avatar: 'https://i.pravatar.cc/150?u=kavita', score: 1390, rank: 8, streak: 3 },
];

export const DUMMY_REUNIONS = [
  { id: 'r1', title: 'Batch 2020 Reunion', date: '15 Aug 2026', location: 'Delhi', attendees: 45, totalInvited: 78, expenses: 25000, pollEndDate: '10 Aug 2026' },
  { id: 'r2', title: 'CS Department Meetup', date: '20 Sep 2026', location: 'Mumbai', attendees: 23, totalInvited: 45, expenses: 12000, pollEndDate: '15 Sep 2026' },
];

export const DUMMY_CHAT_TOPICS = [
  { id: 't1', title: 'What if our professors had Instagram?', category: 'College Memories', icon: '🎓' },
  { id: 't2', title: 'Rate the best movie of 2019', category: 'Movies', icon: '🎬' },
  { id: 't3', title: 'What was your first impression of me?', category: 'Relationships', icon: '💕' },
  { id: 't4', title: 'If you could time travel, what would you change?', category: 'Life Discussions', icon: '⏰' },
  { id: 't5', title: 'Most embarrassing moment in college?', category: 'Funny Questions', icon: '😂' },
  { id: 't6', title: 'Which canteen item do you miss the most?', category: 'College Memories', icon: '🍕' },
  { id: 't7', title: 'Who in our group is most likely to become a millionaire?', category: 'Funny Questions', icon: '💰' },
  { id: 't8', title: 'Best trip we ever had as a group?', category: 'College Memories', icon: '✈️' },
];

export const DUMMY_HELP_REQUESTS = [
  { id: 'h1', type: 'Blood Donation', user: 'Priya Patel', avatar: 'https://i.pravatar.cc/150?u=priya', urgency: 'urgent', description: 'Need B+ blood donor for emergency surgery', location: 'Mumbai Central Hospital', time: '2h ago', responders: 3 },
  { id: 'h2', type: 'Job Referral', user: 'Amit Singh', avatar: 'https://i.pravatar.cc/150?u=amit', urgency: 'normal', description: 'Looking for SDE-2 referral at Google/Microsoft', location: 'Remote', time: '5h ago', responders: 7 },
  { id: 'h3', type: 'Emergency Help', user: 'Neha Gupta', avatar: 'https://i.pravatar.cc/150?u=neha', urgency: 'urgent', description: 'Need immediate transportation to hospital', location: 'Andheri West, Mumbai', time: '1h ago', responders: 5 },
  { id: 'h4', type: 'Hospital Support', user: 'Rohit Verma', avatar: 'https://i.pravatar.cc/150?u=rohit', urgency: 'normal', description: 'Looking for good oncologist recommendations', location: 'Delhi NCR', time: '1d ago', responders: 12 },
];

export const DUMMY_SUGGESTED_FRIENDS = [
  { id: 's1', name: 'Arjun Mehta', avatar: 'https://i.pravatar.cc/150?u=arjun', college: 'Delhi University', branch: 'Computer Science', section: 'A', passoutYear: 2020, mutualFriends: 8 },
  { id: 's2', name: 'Sneha Kapoor', avatar: 'https://i.pravatar.cc/150?u=sneha', college: 'Delhi University', branch: 'Computer Science', section: 'A', passoutYear: 2020, mutualFriends: 14 },
  { id: 's3', name: 'Manish Yadav', avatar: 'https://i.pravatar.cc/150?u=manish', college: 'Delhi University', branch: 'Computer Science', section: 'B', passoutYear: 2020, mutualFriends: 6 },
  { id: 's4', name: 'Pooja Jain', avatar: 'https://i.pravatar.cc/150?u=pooja', college: 'Delhi University', branch: 'Electrical', section: 'A', passoutYear: 2019, mutualFriends: 11 },
];

export const DUMMY_ACTIVE_FRIENDS = [
  { id: '2', name: 'Priya Patel', nickname: 'Pri', avatar: 'https://i.pravatar.cc/150?u=priya', city: 'Mumbai', distance: '1.2 km', isOnline: true },
  { id: '7', name: 'Rohit Verma', nickname: 'Ro', avatar: 'https://i.pravatar.cc/150?u=rohit', city: 'Mumbai', distance: '3.5 km', isOnline: true },
  { id: '6', name: 'Ananya Reddy', nickname: 'Anu', avatar: 'https://i.pravatar.cc/150?u=ananya', city: 'Mumbai', distance: '5.0 km', isOnline: true },
];

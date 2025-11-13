import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

const quizCategories = [
  { id: 1, title: 'Mental Health Basics', icon: 'brain', color: '#FF6B6B' },
  { id: 2, title: 'Anxiety & Stress', icon: 'thunderstorm', color: '#4ECDC4' },
  { id: 3, title: 'Depression Awareness', icon: 'rainy', color: '#95E1D3' },
  { id: 4, title: 'Self-Care Strategies', icon: 'heart', color: '#F38181' },
  { id: 5, title: 'Mindfulness & Meditation', icon: 'flower', color: '#AA96DA' },
  { id: 6, title: 'Sleep & Mental Health', icon: 'moon', color: '#5B9BD5' },
];

export default function QuizScreen() {
  const router = useRouter();

  const handleQuizPress = (quizId: number, title: string) => {
    router.push(`/quiz-session?id=${quizId}&title=${encodeURIComponent(title)}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mental Health Quizzes</Text>
        <Text style={styles.subtitle}>Test your knowledge and learn</Text>
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.cardsContainer}
        showsVerticalScrollIndicator={false}
      >
        {quizCategories.map((quiz) => (
          <TouchableOpacity
            key={quiz.id}
            style={styles.card}
            onPress={() => handleQuizPress(quiz.id, quiz.title)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconContainer, { backgroundColor: quiz.color }]}>
              <Ionicons name={quiz.icon as any} size={32} color="#fff" />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{quiz.title}</Text>
              <Text style={styles.cardSubtitle}>Tap to start quiz</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#888" />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  header: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#aaa',
  },
  scrollView: {
    flex: 1,
  },
  cardsContainer: {
    padding: 15,
    paddingBottom: 30,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2f3439',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#999',
  },
});

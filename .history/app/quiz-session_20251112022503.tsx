import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function QuizSessionScreen() {
  const router = useRouter();
  const { id, title } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-back" size={24} color="#fff" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Ionicons name="clipboard-outline" size={80} color="#ffd33d" />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>Quiz ID: {id}</Text>
        <Text style={styles.placeholder}>Quiz questions will appear here</Text>
        
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>• Questions will be loaded from API</Text>
          <Text style={styles.infoText}>• Multiple choice format</Text>
          <Text style={styles.infoText}>• Track your progress</Text>
          <Text style={styles.infoText}>• Get instant feedback</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    padding: 8,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 30,
  },
  placeholder: {
    fontSize: 16,
    color: '#999',
    marginBottom: 30,
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: '#2f3439',
    borderRadius: 12,
    padding: 20,
    width: '100%',
  },
  infoText: {
    fontSize: 14,
    color: '#ddd',
    marginBottom: 8,
  },
});

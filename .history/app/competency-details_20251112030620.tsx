import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Competency content data
const competencyContent: { [key: string]: string } = {
  '1': `Alternating Current (AC)

AC is electricity that changes direction repeatedly, unlike DC which flows in only one direction.
Each full reversal is a cycle, and the number of cycles per second is the frequency (Hz).
In North America, standard frequency is 60 Hz.

The Waveform

AC follows a smooth sine wave, rising to a positive peak, falling to a negative peak, and repeating continuously.
This wave shape allows for efficient and reliable transmission of power.

Key Terms

Peak Value: The highest voltage or current reached.

RMS Value: The effective usable value, equal to 0.707 × Peak Value.
For example, 120 V AC (RMS) is approximately 170 V Peak.

Phase Difference

Voltage and current in an AC circuit may not always rise and fall together:

Resistive circuits: Voltage and current are in sync.

Inductive circuits (motors): Current lags behind voltage.

Capacitive circuits: Current leads voltage.

This difference in timing affects how efficiently power is used.

Why AC is Used

AC can be easily transformed to higher or lower voltages, making it ideal for generation, transmission, and distribution.
It is the standard form of electricity for homes, industries, and cities due to its efficiency and flexibility.`,
  '2': 'Content for Competency 2 will be added here.',
  '3': 'Content for Competency 3 will be added here.',
  '4': 'Content for Competency 4 will be added here.',
  '5': 'Content for Competency 5 will be added here.',
  '6': 'Content for Competency 6 will be added here.',
};

export default function CompetencyDetailsScreen() {
  const router = useRouter();
  const { id, title } = useLocalSearchParams();
  
  const content = competencyContent[id as string] || 'Content not available.';

  const handleStartQuiz = () => {
    router.push(`/quiz-session?id=${id}&title=${encodeURIComponent(title as string)}&content=${encodeURIComponent(content)}`);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-back" size={24} color="#fff" />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>{title}</Text>
        <View style={styles.badgeContainer}>
          <Ionicons name="book-outline" size={20} color="#ffd33d" />
          <Text style={styles.badgeText}>Study Material</Text>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentBox}>
          <Text style={styles.contentText}>{content}</Text>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color="#4ECDC4" />
          <Text style={styles.infoText}>
            Read through the material above, then test your understanding with a 10-question quiz.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.startButton}
          onPress={handleStartQuiz}
          activeOpacity={0.8}
        >
          <Text style={styles.startButtonText}>Start Quiz</Text>
          <Ionicons name="arrow-forward" size={20} color="#25292e" />
        </TouchableOpacity>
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
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2f3439',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2f3439',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  badgeText: {
    color: '#ffd33d',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  contentBox: {
    backgroundColor: '#2f3439',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  contentText: {
    color: '#ddd',
    fontSize: 15,
    lineHeight: 24,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#1a3a3a',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  infoText: {
    flex: 1,
    color: '#4ECDC4',
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 12,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#25292e',
    borderTopWidth: 1,
    borderTopColor: '#2f3439',
  },
  startButton: {
    backgroundColor: '#ffd33d',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 12,
    gap: 8,
  },
  startButtonText: {
    color: '#25292e',
    fontSize: 16,
    fontWeight: '700',
  },
});

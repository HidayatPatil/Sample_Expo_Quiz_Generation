import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View, ActivityIndicator, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import QuestionCard from '@/components/QuestionCard';

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

export default function QuizSessionScreen() {
  const router = useRouter();
  const { id, title } = useLocalSearchParams();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    fetchQuizQuestions();
  }, []);

  const fetchQuizQuestions = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get API key from environment
      const apiKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
      
      if (!apiKey) {
        throw new Error('OpenAI API key not found. Please check your .env file.');
      }

      // Create prompt based on competency
      const prompt = `Generate 10 multiple choice questions about mental health competency: "${title}".
      
Return ONLY a valid JSON array with this exact structure:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": "Option A"
  }
]

Requirements:
- Exactly 10 questions
- Each question must have exactly 4 options
- correctAnswer must be one of the options (exact match)
- Questions should be relevant to mental health and the competency topic
- Return ONLY the JSON array, no other text`;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful assistant that generates quiz questions in valid JSON format only.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      
      // Parse the JSON response
      const parsedQuestions = JSON.parse(content);
      
      if (!Array.isArray(parsedQuestions) || parsedQuestions.length !== 10) {
        throw new Error('Invalid response format from API');
      }

      setQuestions(parsedQuestions);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching quiz questions:', err);
      setError(err instanceof Error ? err.message : 'Failed to load quiz questions');
      setLoading(false);
    }
  };

  const handleAnswer = (selectedAnswer: string) => {
    const newAnswers = [...userAnswers, selectedAnswer];
    setUserAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      // Move to next question
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Quiz completed, calculate score
      calculateScore(newAnswers);
    }
  };

  const calculateScore = async (answers: string[]) => {
    let correctCount = 0;
    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correctCount++;
      }
    });

    const finalScore = correctCount;
    setScore(finalScore);
    setQuizCompleted(true);

    // Save result to AsyncStorage
    await saveQuizResult(finalScore);
  };

  const saveQuizResult = async (finalScore: number) => {
    try {
      const result = {
        competencyId: id,
        competencyTitle: title,
        score: finalScore,
        totalQuestions: questions.length,
        date: new Date().toISOString(),
      };

      // Get existing results
      const existingResults = await AsyncStorage.getItem('quizResults');
      const results = existingResults ? JSON.parse(existingResults) : [];
      
      // Add new result
      results.push(result);
      
      // Save back to storage
      await AsyncStorage.setItem('quizResults', JSON.stringify(results));
    } catch (err) {
      console.error('Error saving quiz result:', err);
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setQuizCompleted(false);
    setScore(0);
    fetchQuizQuestions();
  };

  const handleExit = () => {
    router.back();
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={handleExit}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#ffd33d" />
          <Text style={styles.loadingText}>Generating quiz questions...</Text>
          <Text style={styles.loadingSubtext}>This may take a few moments</Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={handleExit}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.centerContent}>
          <Ionicons name="alert-circle" size={80} color="#ff6b6b" />
          <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchQuizQuestions}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (quizCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.resultsContainer}>
          <Ionicons 
            name={percentage >= 70 ? "trophy" : "ribbon"} 
            size={100} 
            color={percentage >= 70 ? "#ffd33d" : "#4ECDC4"} 
          />
          <Text style={styles.resultsTitle}>Quiz Completed!</Text>
          <Text style={styles.competencyTitle}>{title}</Text>
          
          <View style={styles.scoreBox}>
            <Text style={styles.scoreText}>Your Score</Text>
            <Text style={styles.scoreBig}>{score}/{questions.length}</Text>
            <Text style={styles.scorePercentage}>{percentage}%</Text>
          </View>

          <View style={styles.resultsButtonsContainer}>
            <TouchableOpacity style={styles.resultsButton} onPress={handleRetry}>
              <Ionicons name="refresh" size={20} color="#fff" />
              <Text style={styles.resultsButtonText}>Try Again</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.resultsButton, styles.exitButton]} onPress={handleExit}>
              <Ionicons name="home" size={20} color="#25292e" />
              <Text style={[styles.resultsButtonText, styles.exitButtonText]}>Back to Quizzes</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={handleExit}>
        <Ionicons name="close" size={24} color="#fff" />
      </TouchableOpacity>
      
      <Text style={styles.headerTitle}>{title}</Text>
      
      <QuestionCard
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={questions.length}
        question={questions[currentQuestionIndex].question}
        options={questions[currentQuestionIndex].options}
        onAnswer={handleAnswer}
      />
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

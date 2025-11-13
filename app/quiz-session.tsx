import QuestionCard from '@/components/QuestionCard';
import Ionicons from '@expo/vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

export default function QuizSessionScreen() {
  const router = useRouter();
  const { id, title, content } = useLocalSearchParams();
  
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
      
      console.log('API Key found:', apiKey ? `Yes (${apiKey.substring(0, 20)}...)` : 'No');
      
      if (!apiKey) {
        throw new Error('OpenAI API key not found. Please check your .env file and restart the server.');
      }
      
      if (!apiKey.startsWith('sk-')) {
        throw new Error('Invalid API key format. OpenAI keys should start with "sk-"');
      }

      // Add randomization to ensure different questions each time
      const timestamp = Date.now();
      
      // Create prompt based on the provided content
      const prompt = `Based on the following educational content, generate 10 UNIQUE multiple choice questions to test understanding:

CONTENT:
${content}

IMPORTANT: Generate NEW and DIFFERENT questions each time. Do not repeat the same questions. Include questions about:
1. Direct concepts and facts from the content above
2. Related concepts and applications that extend beyond the content
3. Real-world scenarios and practical applications of these concepts
4. Comparative questions that relate to similar topics in the field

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
- Generate VARIED questions covering both the provided content AND related relevant topics
- Include a mix of factual recall, conceptual understanding, and applied knowledge questions
- Ensure questions are DIFFERENT from previous quiz attempts
- Make questions challenging but fair
- Return ONLY the JSON array, no other text

Generation ID: ${timestamp}`;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-5-mini',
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
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('API Error:', errorData);
        
        if (response.status === 401) {
          throw new Error('Invalid API key. Please verify your OpenAI API key in the .env file is correct and active.');
        }
        
        throw new Error(`API request failed: ${response.status} - ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();
      const apiResponse = data.choices[0].message.content;
      
      // Parse the JSON response
      const parsedQuestions = JSON.parse(apiResponse);
      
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
        correctAnswer={questions[currentQuestionIndex].correctAnswer}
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
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginTop: 60,
    marginBottom: 10,
    paddingHorizontal: 20,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  loadingText: {
    fontSize: 18,
    color: '#fff',
    marginTop: 20,
    fontWeight: '600',
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#aaa',
    marginTop: 8,
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  retryButton: {
    backgroundColor: '#ffd33d',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
  },
  retryButtonText: {
    color: '#25292e',
    fontSize: 16,
    fontWeight: '700',
  },
  resultsContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 60,
  },
  resultsTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
  },
  competencyTitle: {
    fontSize: 16,
    color: '#aaa',
    marginBottom: 30,
    textAlign: 'center',
  },
  scoreBox: {
    backgroundColor: '#2f3439',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    marginBottom: 30,
    width: '100%',
  },
  scoreText: {
    fontSize: 16,
    color: '#aaa',
    marginBottom: 10,
  },
  scoreBig: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  scorePercentage: {
    fontSize: 24,
    color: '#ffd33d',
    fontWeight: '600',
  },
  resultsButtonsContainer: {
    width: '100%',
    gap: 12,
  },
  resultsButton: {
    backgroundColor: '#2f3439',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  resultsButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  exitButton: {
    backgroundColor: '#ffd33d',
  },
  exitButtonText: {
    color: '#25292e',
  },
});

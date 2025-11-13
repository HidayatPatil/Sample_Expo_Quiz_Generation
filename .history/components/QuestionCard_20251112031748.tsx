import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface QuestionCardProps {
  questionNumber: number;
  totalQuestions: number;
  question: string;
  options: string[];
  correctAnswer: string;
  onAnswer: (selectedAnswer: string) => void;
}

export default function QuestionCard({
  questionNumber,
  totalQuestions,
  question,
  options,
  correctAnswer,
  onAnswer,
}: QuestionCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOptionSelect = (option: string) => {
    if (!showFeedback && !isSubmitting) {
      setSelectedOption(option);
    }
  };

  const handleSubmit = async () => {
    if (selectedOption && !isSubmitting) {
      setIsSubmitting(true);
      setShowFeedback(true);
      
      // Wait 2 seconds to show feedback
      setTimeout(() => {
        onAnswer(selectedOption);
        setSelectedOption(null);
        setShowFeedback(false);
        setIsSubmitting(false);
      }, 2000);
    }
  };

  const getOptionStyle = (option: string) => {
    if (!showFeedback) {
      return selectedOption === option ? styles.optionButtonSelected : null;
    }
    
    // Show feedback
    if (option === correctAnswer) {
      return styles.optionButtonCorrect;
    }
    if (option === selectedOption && option !== correctAnswer) {
      return styles.optionButtonWrong;
    }
    return null;
  };

  const getOptionBorderColor = (option: string) => {
    if (!showFeedback) {
      return selectedOption === option ? '#ffd33d' : '#2f3439';
    }
    
    if (option === correctAnswer) {
      return '#4CAF50';
    }
    if (option === selectedOption && option !== correctAnswer) {
      return '#FF5252';
    }
    return '#2f3439';
  };

  return (
    <View style={styles.container}>
      {/* Progress indicator */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Question {questionNumber} of {totalQuestions}
        </Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${(questionNumber / totalQuestions) * 100}%` }
            ]} 
          />
        </View>
      </View>

      {/* Question */}
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{question}</Text>
      </View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {options.map((option, index) => {
          const isCorrect = showFeedback && option === correctAnswer;
          const isWrong = showFeedback && option === selectedOption && option !== correctAnswer;
          
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                { borderColor: getOptionBorderColor(option) },
                getOptionStyle(option),
              ]}
              onPress={() => handleOptionSelect(option)}
              activeOpacity={0.7}
              disabled={showFeedback}
            >
              <View style={styles.optionContent}>
                <View style={[
                  styles.radioCircle,
                  selectedOption === option && !showFeedback && styles.radioCircleSelected,
                  isCorrect && styles.radioCircleCorrect,
                  isWrong && styles.radioCircleWrong,
                ]}>
                  {selectedOption === option && !showFeedback && (
                    <View style={styles.radioInnerCircle} />
                  )}
                  {isCorrect && (
                    <Ionicons name="checkmark" size={16} color="#fff" />
                  )}
                  {isWrong && (
                    <Ionicons name="close" size={16} color="#fff" />
                  )}
                </View>
                <Text style={[
                  styles.optionText,
                  selectedOption === option && !showFeedback && styles.optionTextSelected,
                  isCorrect && styles.optionTextCorrect,
                  isWrong && styles.optionTextWrong,
                ]}>
                  {option}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Next Button */}
      <TouchableOpacity
        style={[
          styles.nextButton,
          (!selectedOption || isSubmitting) && styles.nextButtonDisabled,
        ]}
        onPress={handleSubmit}
        disabled={!selectedOption || isSubmitting}
        activeOpacity={0.8}
      >
        <Text style={[
          styles.nextButtonText,
          (!selectedOption || isSubmitting) && styles.nextButtonTextDisabled,
        ]}>
          {isSubmitting ? 'Loading...' : questionNumber === totalQuestions ? 'Finish Quiz' : 'Next Question'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  progressContainer: {
    marginBottom: 30,
  },
  progressText: {
    color: '#aaa',
    fontSize: 14,
    marginBottom: 8,
    textAlign: 'center',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#2f3439',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#ffd33d',
    borderRadius: 3,
  },
  questionContainer: {
    backgroundColor: '#2f3439',
    borderRadius: 12,
    padding: 20,
    marginBottom: 25,
  },
  questionText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 26,
  },
  optionsContainer: {
    flex: 1,
    marginBottom: 20,
  },
  optionButton: {
    backgroundColor: '#2f3439',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#2f3439',
  },
  optionButtonSelected: {
    borderColor: '#ffd33d',
    backgroundColor: '#3a3f44',
  },
  optionButtonCorrect: {
    backgroundColor: '#1b5e20',
    borderColor: '#4CAF50',
  },
  optionButtonWrong: {
    backgroundColor: '#b71c1c',
    borderColor: '#FF5252',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#666',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleSelected: {
    borderColor: '#ffd33d',
  },
  radioCircleCorrect: {
    borderColor: '#4CAF50',
    backgroundColor: '#4CAF50',
  },
  radioCircleWrong: {
    borderColor: '#FF5252',
    backgroundColor: '#FF5252',
  },
  radioInnerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ffd33d',
  },
  optionText: {
    color: '#ddd',
    fontSize: 16,
    flex: 1,
  },
  optionTextSelected: {
    color: '#fff',
    fontWeight: '500',
  },
  optionTextCorrect: {
    color: '#fff',
    fontWeight: '600',
  },
  optionTextWrong: {
    color: '#fff',
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#ffd33d',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    backgroundColor: '#3a3f44',
  },
  nextButtonText: {
    color: '#25292e',
    fontSize: 16,
    fontWeight: '700',
  },
  nextButtonTextDisabled: {
    color: '#666',
  },
});

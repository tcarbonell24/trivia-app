import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchQuestions, fetchToken } from "../services/triviaApi";
import "../styles/quiz.css";

function Quiz() {
  const navigate = useNavigate(); // Used to go to results page

  // State variables
  const [questions, setQuestions] = useState([]); // All questions
  const [currentIndex, setCurrentIndex] = useState(0); // Current question index
  const [shuffledAnswers, setShuffledAnswers] = useState([]); // Answers for current question
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(""); // Error message
  const [selectedAnswer, setSelectedAnswer] = useState(""); // Answer chosen by user
  const [score, setScore] = useState(0); // Number of correct answers
  const [userAnswers, setUserAnswers] = useState([]); // Record of all answers
  const [token, setToken] = useState(""); // API token

  // Shuffle the answers for a question so they appear in random order
  const shuffleAnswers = (question) => {
    const allAnswers = [...question.incorrect_answers, question.correct_answer];
    setShuffledAnswers(allAnswers.sort(() => Math.random() - 0.5));
  };

  // Start quiz: fetch token and questions, reset state
  const startQuiz = async () => {
    setLoading(true);
    setError("");

    try {
      let newToken = token;
      if (!newToken) {
        newToken = await fetchToken();
        setToken(newToken);
      }

      const data = await fetchQuestions(10, newToken);
      setQuestions(data);
      setCurrentIndex(0);
      setSelectedAnswer("");
      setScore(0);
      setUserAnswers([]);
      shuffleAnswers(data[0]); // Shuffle first question
    } catch (err) {
      setError("Failed to load questions. Try again.");
    }

    setLoading(false);
  };

  // Called when user clicks an answer
  const chooseAnswer = (answer) => {
    if (selectedAnswer) return;

    setSelectedAnswer(answer);
    const question = questions[currentIndex];
    const isCorrect = answer === question.correct_answer;
    if (isCorrect) setScore(score + 1);

    setUserAnswers([
      ...userAnswers,
      {
        question: question.question,
        selected: answer,
        correctAnswer: question.correct_answer,
        isCorrect,
      },
    ]);
  };

  // Go to next question or finish quiz
  const nextQuestion = () => {
    if (currentIndex + 1 >= questions.length) {
      navigate("/results", {
        state: { score, total: questions.length, userAnswers },
      });
    } else {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setSelectedAnswer("");
      shuffleAnswers(questions[nextIndex]); // Shuffle next question
    }
  };

  const question = questions[currentIndex];

  return (
    <div className="quiz-page page-center">
      <div className="card">
        <h1 className="quiz-title">Quiz</h1>

        {/* Start quiz button */}
        {!question && (
          <div className="quiz-buttons-container">
            <button
              className="quiz-start-btn"
              onClick={startQuiz}
              disabled={loading}
            >
              {loading ? "Loading..." : "Start Quiz"}
            </button>
          </div>
        )}

        {/* Show error message */}
        {error && <p className="quiz-error">{error}</p>}

        {/* Question and answers */}
        {question && (
          <>
            {/* Meta info: counter, difficulty, progress */}
            <div className="quiz-meta">
              <div className="quiz-counter">
                Question {currentIndex + 1} / {questions.length}
              </div>
              <div className={`quiz-difficulty ${question.difficulty}`}>
                {question.difficulty}
              </div>
              <div className="quiz-progress-bar">
                <div
                  className="quiz-progress-fill"
                  style={{
                    width: `${Math.round(
                      ((currentIndex + 1) / questions.length) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            {/* Question text */}
            <div className="quiz-question-container">
              <h2
                className="quiz-question-text"
                dangerouslySetInnerHTML={{ __html: question.question }}
              />

              {/* Answer buttons */}
              <div className="quiz-answers-container">
                {shuffledAnswers.map((answer) => {
                  let btnClass = "";
                  if (selectedAnswer) {
                    if (answer === question.correct_answer) btnClass = "correct";
                    else if (answer === selectedAnswer) btnClass = "wrong";
                  }

                  return (
                    <button
                      key={answer}
                      className={`quiz-answer-btn ${btnClass}`}
                      onClick={() => chooseAnswer(answer)}
                      disabled={!!selectedAnswer} // Disable after selection
                    >
                      <span dangerouslySetInnerHTML={{ __html: answer }} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Next question button */}
            <div className="quiz-buttons-container">
              <button
                className="quiz-next-btn"
                onClick={nextQuestion}
                disabled={!selectedAnswer}
              >
                {currentIndex + 1 >= questions.length
                  ? "Finish"
                  : "Next Question"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Quiz;

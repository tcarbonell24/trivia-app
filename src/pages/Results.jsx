import { useLocation, useNavigate } from "react-router-dom";
import "../styles/results.css";

function Results() {
  const navigate = useNavigate(); // Used to move to other pages
  const { state } = useLocation(); // Get data passed from the Quiz page

  // Get quiz data safely, or default to 0 / empty
  const score = state?.score || 0;
  const total = state?.total || 0;
  const userAnswers = state?.userAnswers || [];

  // Calculate the percentage of correct answers
  const percentage = total ? Math.round((score / total) * 100) : 0;

  // If the user opens this page directly (no quiz data)
  if (score === 0 && total === 0) {
    return (
      <div className="results-page page-center">
        <div className="card">
          <h1 className="results-title">Oops!</h1>
          <p className="results-score">
            It looks like you navigated to this page directly.
          </p>
          <p>Please start the quiz from the <strong>Home</strong> page.</p>

          {/* Button to go back to Home */}
          <div className="results-buttons-container">
            <button className="results-restart-btn" onClick={() => navigate("/")}>
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="results-page page-center">
      <div className="card">
        <h1 className="results-title">Results</h1>

        {/* Show final score */}
        <h2 className="results-score">
          You scored {score} / {total} ({percentage}%)
        </h2>

        {/* Show all the questions and answers */}
        <div className="results-list">
          {userAnswers.map((item, index) => {
            const isCorrect = item.isCorrect; // Check if answer was correct

            return (
              <div key={index} className="results-item">
                {/* Question text */}
                <p className="results-question">
                  <strong>Q{index + 1}:</strong>{" "}
                  <span dangerouslySetInnerHTML={{ __html: item.question }} />
                </p>

                {/* User's answer */}
                <p
                  className={`results-user-answer ${isCorrect ? "correct" : "wrong"}`}
                >
                  Your Answer:{" "}
                  <span dangerouslySetInnerHTML={{ __html: item.selected }} />
                </p>

                {/* Show correct answer if user was wrong */}
                {!isCorrect && (
                  <p className="results-correct-answer">
                    Correct Answer:{" "}
                    <span dangerouslySetInnerHTML={{ __html: item.correctAnswer }} />
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Button to play the quiz again */}
        <div className="results-buttons-container">
          <button
            className="results-restart-btn"
            onClick={() => navigate("/quiz")}
          >
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;

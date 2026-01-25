// Link allows navigation between pages without reloading
import { Link } from "react-router-dom";

// Page-specific and shared styles
import "../styles/home.css";
import "../styles/card.css";

function Home() {
  return (
    <div className="home-page page-center">
      {/* Card container for content */}
      <div className="card">
        {/* Main title */}
        <h1 className="home-title">Welcome to the Trivia Quiz!</h1>

        {/* Quiz instructions */}
        <p className="home-description">
          On the next page, you'll be faced with a quiz of 10 randomly selected questions covering a range of topics like entertainment, science, pop culture, history, and more! You'll see the difficulty of each question, so don't feel too bad if you miss a hard one.
        </p>

        <br></br>

        <p className="home-description">
          Once you answer all 10, you'll be taken to the results page to see how you did. If at any point you want to start over, just click the "Home" link above!
        </p>
        
        <br></br>

        {/* Button to navigate to the quiz page */}
        <Link to="/quiz" className="home-start-btn">
          Go To Quiz
        </Link>
      </div>
    </div>
  );
}

export default Home;

import { useEffect, useState } from "react";

// This is the main application component, now self-contained.
const MathQuiz = () => {
  const [leftHandNum, setLeftHandNum] = useState(Math.floor(Math.random() * 9) + 1);
  const [rightHandNum, setRightHandNum] = useState(Math.floor(Math.random() * 9) + 1);
  const [userAnswer, setUserAnswer] = useState('');
  const [questionsAsked, setQuestionsAsked] = useState(0);
  const [questionsCorrect, setQuestionsCorrect] = useState(0);
  const [showAnswerResult, setShowAnswerResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Focus the input field when the component mounts or a new question is generated.
  useEffect(() => {
    const inputElement = document.getElementById('answer-input');
    if (inputElement) {
      inputElement.focus();
    }
  }, [questionsAsked]);

  // Calculates the percentage of correct answers.
  const calculatePercentage = () => {
    if (questionsAsked === 0) {
      return '0%';
    }
    const percentage = Math.round((questionsCorrect / questionsAsked) * 100);
    return `${percentage}%`;
  };

  // Handles the user's answer submission.
  const handleSubmitAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (userAnswer === '') {
      return;
    }

    const correctSum = leftHandNum + rightHandNum;
    const isAnswerCorrect = parseInt(userAnswer, 10) === correctSum;

    setQuestionsAsked(questionsAsked + 1);
    setIsCorrect(isAnswerCorrect);
    setShowAnswerResult(true);

    if (isAnswerCorrect) {
      setQuestionsCorrect(questionsCorrect + 1);
    }

    setTimeout(() => {
      setUserAnswer('');
      setLeftHandNum(Math.floor(Math.random() * 9) + 1);
      setRightHandNum(Math.floor(Math.random() * 9) + 1);
      setShowAnswerResult(false);
    }, 1500);
  };

  const getAnswerMessage = () => {
    return isCorrect ? 'Correct!' : 'Incorrect!';
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md text-center">
        {/* Header Section */}
        <div className="bg-blue-500 rounded-xl p-6 mb-8 shadow-inner">
          <img
            src="https://www.publicdomainpictures.net/pictures/350000/velka/quiz-white-stamp-text-on-green.jpg"
            alt="Quiz Stamp"
            className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white shadow-lg"
          />
          <h1 className="text-3xl font-extrabold text-white">The Math Quiz</h1>
        </div>

        {/* Question and Input */}
        <p className="text-4xl font-black text-gray-800 mb-6">
          What is {leftHandNum} + {rightHandNum}?
        </p>
        <form onSubmit={handleSubmitAnswer} className="flex flex-col items-center">
          <input
            id="answer-input"
            className="w-full p-4 mb-4 text-2xl text-center rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none transition-all duration-300"
            type="number"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Your Answer"
          />
          <button
            type="submit"
            className="w-full p-4 mb-6 bg-green-500 text-white font-bold text-lg rounded-xl shadow-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-105"
          >
            Submit Answer
          </button>
        </form>

        {/* Answer Result Feedback */}
        {showAnswerResult && (
          <p className={`text-2xl font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'} transition-all duration-500 transform scale-110 mb-4`}>
            {getAnswerMessage()}
          </p>
        )}

        {/* Results Section */}
        <div className="bg-gray-100 p-4 rounded-xl shadow-md border border-gray-200">
          <p className="text-xl text-gray-700 font-semibold mb-2">
            Questions Asked: <span className="text-blue-500">{questionsAsked}</span>
          </p>
          <p className="text-xl text-gray-700 font-semibold mb-2">
            Correct Answers: <span className="text-green-500">{questionsCorrect}</span>
          </p>
          <p className="text-xl text-gray-700 font-semibold">
            Percentage Correct: <span className="text-purple-500">{calculatePercentage()}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default MathQuiz;
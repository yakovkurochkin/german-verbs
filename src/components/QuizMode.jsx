import { useState } from 'react';
import { Check, X } from 'lucide-react';

const QuizMode = ({ verbs, onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState({ prät: '', part: '' });
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const currentVerb = verbs[currentIndex];

  const checkAnswer = () => {
    const prätCorrect =
      userAnswer.prät.toLowerCase().trim() === currentVerb.prät.toLowerCase();
    const partCorrect =
      userAnswer.part.toLowerCase().trim() === currentVerb.part.toLowerCase();

    if (prätCorrect && partCorrect) {
      setScore((prev) => ({ correct: prev.correct + 1, total: prev.total + 1 }));
    } else {
      setScore((prev) => ({ ...prev, total: prev.total + 1 }));
    }
    setShowResult(true);
  };

  const nextQuestion = () => {
    setUserAnswer({ prät: '', part: '' });
    setShowResult(false);
    setCurrentIndex((prev) => (prev + 1) % verbs.length);
  };

  const isCorrect =
    userAnswer.prät.toLowerCase().trim() === currentVerb.prät.toLowerCase() &&
    userAnswer.part.toLowerCase().trim() === currentVerb.part.toLowerCase();

  const accuracy =
    score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
      <div className="max-w-md mx-auto">
        <button
          onClick={onBack}
          className="mb-4 text-purple-600 flex items-center gap-2"
        >
          &larr; Назад
        </button>

        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">
              Правильных: {score.correct}/{score.total}
            </span>
            <span className="text-purple-600 font-semibold">{accuracy}%</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-4">
          <div className="text-center mb-4">
            <span className="inline-block bg-purple-100 text-purple-700 text-xs px-3 py-1 rounded-full">
              {currentVerb.pattern}
            </span>
          </div>

          <div className="text-center mb-6">
            <div className="text-3xl font-bold text-gray-800 mb-2">
              {currentVerb.inf}
            </div>
            <div className="text-gray-500">{currentVerb.trans}</div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Präteritum
              </label>
              <input
                type="text"
                value={userAnswer.prät}
                onChange={(e) =>
                  setUserAnswer({ ...userAnswer, prät: e.target.value })
                }
                disabled={showResult}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                placeholder="Введи форму..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Partizip II
              </label>
              <input
                type="text"
                value={userAnswer.part}
                onChange={(e) =>
                  setUserAnswer({ ...userAnswer, part: e.target.value })
                }
                disabled={showResult}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                placeholder="Введи форму..."
              />
            </div>
          </div>

          {showResult && (
            <div
              className={`p-4 rounded-lg mb-4 ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}
            >
              {isCorrect ? (
                <div className="flex items-center gap-2 text-green-700">
                  <Check size={20} />
                  <span className="font-medium">Правильно!</span>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 text-red-700 mb-2">
                    <X size={20} />
                    <span className="font-medium">Неправильно</span>
                  </div>
                  <div className="text-sm text-gray-700">
                    <div>
                      Правильно:{' '}
                      <span className="font-semibold">{currentVerb.prät}</span> /{' '}
                      <span className="font-semibold">{currentVerb.part}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {!showResult ? (
            <button
              onClick={checkAnswer}
              disabled={!userAnswer.prät || !userAnswer.part}
              className="w-full bg-purple-600 text-white py-4 rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-purple-700 transition-colors"
            >
              Проверить
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              className="w-full bg-purple-600 text-white py-4 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Следующий глагол &rarr;
            </button>
          )}
        </div>

        <div className="text-center text-sm text-gray-500">
          {currentIndex + 1} / {verbs.length}
        </div>
      </div>
    </div>
  );
};

export default QuizMode;

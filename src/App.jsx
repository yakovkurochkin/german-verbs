import { useState, useRef, useCallback } from 'react';
import { ChevronRight, Check, X, BookOpen, Brain } from 'lucide-react';
import { VERB_PATTERNS, getAllVerbs } from './data/verbs';

const useSwipe = (onSwipeLeft, onSwipeRight) => {
  const touchStart = useRef(null);
  const touchEnd = useRef(null);
  const minSwipeDistance = 50;

  const onTouchStart = useCallback((e) => {
    touchEnd.current = null;
    touchStart.current = e.targetTouches[0].clientX;
  }, []);

  const onTouchMove = useCallback((e) => {
    touchEnd.current = e.targetTouches[0].clientX;
  }, []);

  const onTouchEnd = useCallback(() => {
    if (!touchStart.current || !touchEnd.current) return;
    const distance = touchStart.current - touchEnd.current;
    if (Math.abs(distance) >= minSwipeDistance) {
      if (distance > 0) {
        onSwipeLeft();
      } else {
        onSwipeRight();
      }
    }
    touchStart.current = null;
    touchEnd.current = null;
  }, [onSwipeLeft, onSwipeRight]);

  return { onTouchStart, onTouchMove, onTouchEnd };
};

const FlashcardMode = ({ verbs, onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredVerbs, setMasteredVerbs] = useState(() => {
    const saved = localStorage.getItem('masteredVerbs');
    return saved ? JSON.parse(saved) : [];
  });

  const currentVerb = verbs[currentIndex];
  const isMastered = masteredVerbs.includes(currentVerb.inf);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % verbs.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + verbs.length) % verbs.length);
  };

  const toggleMastered = () => {
    const newMastered = isMastered
      ? masteredVerbs.filter((v) => v !== currentVerb.inf)
      : [...masteredVerbs, currentVerb.inf];
    setMasteredVerbs(newMastered);
    localStorage.setItem('masteredVerbs', JSON.stringify(newMastered));
  };

  const progress = Math.round((masteredVerbs.length / verbs.length) * 100);

  const swipeHandlers = useSwipe(handleNext, handlePrev);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="max-w-md mx-auto">
        <button
          onClick={onBack}
          className="mb-4 text-indigo-600 flex items-center gap-2"
        >
          &larr; Назад
        </button>

        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Прогресс</span>
            <span className="text-sm font-semibold text-indigo-600">
              {progress}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-gray-500">
            {masteredVerbs.length} из {verbs.length} изучено
          </div>
        </div>

        <div
          className="bg-white rounded-xl shadow-lg p-6 mb-4"
          {...swipeHandlers}
        >
          <div className="text-center mb-4">
            <span className="inline-block bg-indigo-100 text-indigo-700 text-xs px-3 py-1 rounded-full">
              {currentVerb.pattern}
            </span>
          </div>

          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="cursor-pointer min-h-[280px] flex flex-col items-center justify-center select-none"
          >
            {!isFlipped ? (
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-800 mb-3">
                  {currentVerb.inf}
                </div>
                <div className="text-lg text-gray-500 mb-4">
                  {currentVerb.trans}
                </div>
                {currentVerb.ex && (
                  <div className="text-sm text-gray-600 italic mb-4 px-2">
                    „{currentVerb.ex.präsens}"
                  </div>
                )}
                <div className="text-sm text-indigo-600">
                  Нажми, чтобы увидеть формы
                </div>
                <div className="text-xs text-gray-400 mt-2">
                  Свайпай влево/вправо для навигации
                </div>
              </div>
            ) : (
              <div className="text-center w-full">
                <div className="space-y-4 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">Präsens</div>
                    <div className="text-lg font-semibold text-gray-800">
                      {currentVerb.inf}
                    </div>
                    {currentVerb.ex && (
                      <div className="text-sm text-gray-600 italic mt-1">
                        „{currentVerb.ex.präsens}"
                      </div>
                    )}
                  </div>
                  <div className="bg-indigo-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">Präteritum</div>
                    <div className="text-lg font-semibold text-indigo-600">
                      {currentVerb.prät}
                    </div>
                    {currentVerb.ex && (
                      <div className="text-sm text-gray-600 italic mt-1">
                        „{currentVerb.ex.prät}"
                      </div>
                    )}
                  </div>
                  <div className="bg-indigo-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">Partizip II</div>
                    <div className="text-lg font-semibold text-indigo-600">
                      {currentVerb.part}
                    </div>
                    {currentVerb.ex && (
                      <div className="text-sm text-gray-600 italic mt-1">
                        „{currentVerb.ex.part}"
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={toggleMastered}
            className={`w-full py-3 rounded-lg font-medium transition-colors ${
              isMastered
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isMastered ? '✓ Выучено' : 'Отметить как выученное'}
          </button>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handlePrev}
            className="flex-1 bg-white py-4 rounded-lg font-medium text-gray-700 shadow-sm hover:shadow-md transition-shadow"
          >
            &larr; Назад
          </button>
          <button
            onClick={handleNext}
            className="flex-1 bg-indigo-600 py-4 rounded-lg font-medium text-white shadow-sm hover:shadow-md transition-shadow"
          >
            Далее &rarr;
          </button>
        </div>

        <div className="text-center mt-4 text-sm text-gray-500">
          {currentIndex + 1} / {verbs.length}
        </div>
      </div>
    </div>
  );
};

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

const PatternSelector = ({ onSelectPattern, onSelectAll }) => {
  const patterns = Object.keys(VERB_PATTERNS);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 p-4">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Сильные глаголы
          </h1>
          <p className="text-gray-600">Выбери паттерн для изучения</p>
        </div>

        <button
          onClick={onSelectAll}
          className="w-full bg-indigo-600 text-white p-4 rounded-xl mb-6 font-medium text-lg shadow-lg hover:shadow-xl transition-shadow"
        >
          Учить все глаголы ({getAllVerbs().length})
        </button>

        <div className="space-y-3">
          {patterns.map((pattern) => {
            const verbCount = VERB_PATTERNS[pattern].length;
            return (
              <button
                key={pattern}
                onClick={() => onSelectPattern(pattern)}
                className="w-full bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-center justify-between group"
              >
                <div className="text-left">
                  <div className="font-semibold text-gray-800 mb-1">
                    {pattern}
                  </div>
                  <div className="text-sm text-gray-500">
                    {verbCount} глаголов
                  </div>
                </div>
                <ChevronRight className="text-gray-400 group-hover:text-indigo-600 transition-colors" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const ModeSelector = ({ verbs, onBack }) => {
  const [mode, setMode] = useState(null);

  if (mode === 'flashcards') {
    return <FlashcardMode verbs={verbs} onBack={() => setMode(null)} />;
  }

  if (mode === 'quiz') {
    return <QuizMode verbs={verbs} onBack={() => setMode(null)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 p-4">
      <div className="max-w-md mx-auto">
        <button
          onClick={onBack}
          className="mb-4 text-indigo-600 flex items-center gap-2"
        >
          &larr; Назад к паттернам
        </button>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Выбери режим
          </h2>
          <p className="text-gray-600">
            {verbs.length} глаголов готовы к изучению
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => setMode('flashcards')}
            className="w-full bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-3 rounded-lg">
                <BookOpen className="text-indigo-600" size={32} />
              </div>
              <div className="text-left flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  Карточки
                </h3>
                <p className="text-sm text-gray-600">
                  Пролистывай и запоминай формы глаголов
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setMode('quiz')}
            className="w-full bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Brain className="text-purple-600" size={32} />
              </div>
              <div className="text-left flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  Квиз
                </h3>
                <p className="text-sm text-gray-600">
                  Проверь свои знания - вводи формы
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedPattern, setSelectedPattern] = useState(null);

  if (!selectedPattern) {
    return (
      <PatternSelector
        onSelectPattern={(pattern) => setSelectedPattern(pattern)}
        onSelectAll={() => setSelectedPattern('all')}
      />
    );
  }

  const verbs =
    selectedPattern === 'all'
      ? getAllVerbs()
      : VERB_PATTERNS[selectedPattern].map((v) => ({
          ...v,
          pattern: selectedPattern,
        }));

  return (
    <ModeSelector verbs={verbs} onBack={() => setSelectedPattern(null)} />
  );
}

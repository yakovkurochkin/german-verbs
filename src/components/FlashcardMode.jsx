import { useState } from 'react';
import useSwipe from '../hooks/useSwipe';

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

export default FlashcardMode;

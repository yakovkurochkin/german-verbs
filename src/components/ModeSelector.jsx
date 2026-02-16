import { useState } from 'react';
import { BookOpen, Brain } from 'lucide-react';
import FlashcardMode from './FlashcardMode';
import QuizMode from './QuizMode';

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

export default ModeSelector;

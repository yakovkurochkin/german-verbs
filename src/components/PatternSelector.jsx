import { ChevronRight } from 'lucide-react';
import { VERB_PATTERNS, getAllVerbs } from '../data/verbs';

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

export default PatternSelector;

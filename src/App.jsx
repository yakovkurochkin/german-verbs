import { useState } from 'react';
import { VERB_PATTERNS, getAllVerbs } from './data/verbs';
import PatternSelector from './components/PatternSelector';
import ModeSelector from './components/ModeSelector';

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

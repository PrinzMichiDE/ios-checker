"use client";

// Deutsch: Moderne Katalog-Verwaltung mit innovativer UX, erweiterten Filtern und verbesserter Darstellung
// English: Modern catalog management with innovative UX, advanced filters and improved display

import { useEffect, useState, useMemo, useCallback } from "react";
import { useCsrf } from "@/hooks/useCsrf";
import QuestionEditor, { Question } from "@/components/admin/QuestionEditor";
import { Search, Plus, Filter, BarChart3, Eye, EyeOff, Download, Upload } from "lucide-react";

// Vereinfachter Katalog-Typ für globalen Katalog
type Catalog = { 
  id: number; 
  name: string;
  erstellungsdatum: string; 
  questionCount: number;
};

interface FilterState {
  text: string;
  type: 'all' | 'single' | 'multiple';
  difficulty: 'all' | 'easy' | 'medium' | 'hard';
  hasExplanation: boolean;
  correctCount: 'all' | 'single' | 'multiple';
}

export default function CatalogManager() {
  const { csrfHeader } = useCsrf();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string|null>(null);
  const [loading, setLoading] = useState(false);
  const [showNewForm, setShowNewForm] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    text: '',
    type: 'all',
    difficulty: 'all',
    hasExplanation: false,
    correctCount: 'all'
  });
  const [viewMode, setViewMode] = useState<'list' | 'grid' | 'compact'>('list');
  const [sortBy, setSortBy] = useState<'index' | 'type' | 'difficulty'>('index');

  // Neue Frage Form State
  const [newQuestion, setNewQuestion] = useState<{
    question: string;
    type: 'single' | 'multiple';
    options: string[];
    correct: number[];
    explanation: string;
    difficulty: 'easy' | 'medium' | 'hard';
  }>({
    question: "",
    type: "single",
    options: ["", ""],
    correct: [0],
    explanation: "",
    difficulty: "medium"
  });

  // Statistiken berechnen
  const stats = useMemo(() => {
    const total = questions.length;
    const single = questions.filter(q => q.type === 'single').length;
    const multiple = questions.filter(q => q.type === 'multiple').length;
    const withExplanation = questions.filter(q => q.explanation).length;
    const avgOptions = total > 0 ? questions.reduce((sum, q) => sum + q.options.length, 0) / total : 0;
    
    return { total, single, multiple, withExplanation, avgOptions: Math.round(avgOptions * 10) / 10 };
  }, [questions]);

  // Gefilterte Fragen
  const filteredQuestions = useMemo(() => {
    let filtered = [...questions];
    
    // Text-Filter
    if (filters.text) {
      const searchTerm = filters.text.toLowerCase();
      filtered = filtered.filter(q => 
        q.question.toLowerCase().includes(searchTerm) ||
        q.options.some(opt => opt.toLowerCase().includes(searchTerm)) ||
        (q.explanation && q.explanation.toLowerCase().includes(searchTerm))
      );
    }
    
    // Typ-Filter
    if (filters.type !== 'all') {
      filtered = filtered.filter(q => q.type === filters.type);
    }
    
    // Schwierigkeits-Filter
    if (filters.difficulty !== 'all') {
      filtered = filtered.filter(q => q.difficulty === filters.difficulty);
    }
    
    // Erklärung-Filter
    if (filters.hasExplanation) {
      filtered = filtered.filter(q => q.explanation && q.explanation.trim());
    }
    
    // Korrekte Antworten-Filter
    if (filters.correctCount !== 'all') {
      filtered = filtered.filter(q => 
        filters.correctCount === 'single' ? q.correct.length === 1 : q.correct.length > 1
      );
    }
    
    return filtered;
  }, [questions, filters]);

  // Sortierung
  const sortedQuestions = useMemo(() => {
    const sorted = [...filteredQuestions];
    switch (sortBy) {
      case 'type':
        return sorted.sort((a, b) => a.type.localeCompare(b.type));
      case 'difficulty':
        const difficultyOrder = { easy: 1, medium: 2, hard: 3 };
        return sorted.sort((a, b) => difficultyOrder[a.difficulty || 'medium'] - difficultyOrder[b.difficulty || 'medium']);
      default:
        return sorted;
    }
  }, [filteredQuestions, sortBy]);

  // Fragen laden (aus dem globalen Katalog)
  const loadQuestions = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/questions');
      const data = await res.json();
      setQuestions(data?.data?.questions || []);
    } catch (err) {
      setError('Fehler beim Laden der Fragen');
    } finally {
      setLoading(false);
    }
  }, []);

  // Neue Frage hinzufügen
  const addQuestion = async () => {
    try {
      setError(null);
      
      // Validierung
      if (newQuestion.question.trim().length < 3) {
        throw new Error('Frage muss mindestens 3 Zeichen enthalten');
      }
      if (newQuestion.options.filter(opt => opt.trim()).length < 2) {
        throw new Error('Mindestens 2 Antwortoptionen erforderlich');
      }
      if (newQuestion.correct.length === 0) {
        throw new Error('Mindestens eine korrekte Antwort angeben');
      }
      
      const validOptions = newQuestion.options.filter(opt => opt.trim());
      if (newQuestion.correct.some(i => i < 0 || i >= validOptions.length)) {
        throw new Error('Korrekte Indizes außerhalb des Bereichs');
      }
      if (newQuestion.type === 'single' && newQuestion.correct.length !== 1) {
        throw new Error('Bei single genau ein korrekter Index erlaubt');
      }

      const payload = {
        mode: 'append',
        questions: [{
          ...newQuestion,
          options: validOptions
        }]
      };

      const res = await fetch('/api/admin/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...csrfHeader },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData?.error || 'Fehler beim Hinzufügen');
      }

      // Form zurücksetzen und Fragen neu laden
      setNewQuestion({
        question: "",
        type: "single",
        options: ["", ""],
        correct: [0],
        explanation: "",
        difficulty: "medium"
      });
      setShowNewForm(false);
      await loadQuestions();
    } catch (err: any) {
      setError(err.message);
    }
  };

  // Option hinzufügen/entfernen
  const addOption = () => {
    setNewQuestion(prev => ({
      ...prev,
      options: [...prev.options, ""]
    }));
  };

  const removeOption = (index: number) => {
    setNewQuestion(prev => ({
      ...prev,
      options: prev.options.filter((_, i) => i !== index),
      correct: prev.correct.filter(i => i !== index).map(i => i > index ? i - 1 : i)
    }));
  };

  // Korrekte Antworten umschalten
  const toggleCorrect = (index: number) => {
    setNewQuestion(prev => {
      const newCorrect = prev.correct.includes(index)
        ? prev.correct.filter(i => i !== index)
        : [...prev.correct, index];
      
      // Bei single type nur eine Antwort erlauben
      if (prev.type === 'single') {
        return { ...prev, correct: [index] };
      }
      
      return { ...prev, correct: newCorrect };
    });
  };

  // Typ ändern
  const changeType = (newType: 'single' | 'multiple') => {
    setNewQuestion(prev => ({
      ...prev,
      type: newType,
      correct: newType === 'single' ? [prev.correct[0] || 0] : prev.correct
    }));
  };

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  if (loading && questions.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header mit Statistiken */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
          <div className="text-2xl font-bold">{stats.total}</div>
          <div className="text-sm opacity-90">Fragen gesamt</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
          <div className="text-2xl font-bold">{stats.single}</div>
          <div className="text-sm opacity-90">Single Choice</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
          <div className="text-2xl font-bold">{stats.multiple}</div>
          <div className="text-sm opacity-90">Multiple Choice</div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
          <div className="text-2xl font-bold">{stats.withExplanation}</div>
          <div className="text-sm opacity-90">Mit Erklärung</div>
        </div>
        <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-lg p-4">
          <div className="text-2xl font-bold">{stats.avgOptions}</div>
          <div className="text-sm opacity-90">Ø Optionen</div>
        </div>
      </div>

      {/* Katalog-Header */}
      <div className="bg-white rounded-lg border p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold">Globaler Fragenkatalog</h3>
            <p className="text-sm text-gray-600">Alle Fragen in einem zentralen Katalog verwalten</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowNewForm(!showNewForm)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Neue Frage
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Upload className="w-4 h-4" />
              Import
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Neue Frage Form */}
      {showNewForm && (
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Neue Frage erstellen</h3>
            <button
              onClick={() => setShowNewForm(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fragentext *
                </label>
                <textarea
                  value={newQuestion.question}
                  onChange={(e) => setNewQuestion(prev => ({ ...prev, question: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Geben Sie hier Ihre Frage ein..."
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fragetyp
                  </label>
                  <select
                    value={newQuestion.type}
                    onChange={(e) => changeType(e.target.value as 'single' | 'multiple')}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="single">Single Choice</option>
                    <option value="multiple">Multiple Choice</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Schwierigkeit
                  </label>
                  <select
                    value={newQuestion.difficulty}
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, difficulty: e.target.value as any }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="easy">Einfach</option>
                    <option value="medium">Mittel</option>
                    <option value="hard">Schwer</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Antwortoptionen *
                </label>
                <div className="space-y-2">
                  {newQuestion.options.map((option, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type={newQuestion.type === 'single' ? 'radio' : 'checkbox'}
                        checked={newQuestion.correct.includes(index)}
                        onChange={() => toggleCorrect(index)}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => setNewQuestion(prev => ({
                          ...prev,
                          options: prev.options.map((opt, i) => i === index ? e.target.value : opt)
                        }))}
                        className="flex-1 border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={`Option ${index + 1}`}
                      />
                      {newQuestion.options.length > 2 && (
                        <button
                          onClick={() => removeOption(index)}
                          className="text-red-500 hover:text-red-700 px-2"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={addOption}
                    className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    Option hinzufügen
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Erklärung (optional)
                </label>
                <textarea
                  value={newQuestion.explanation}
                  onChange={(e) => setNewQuestion(prev => ({ ...prev, explanation: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={2}
                  placeholder="Erklärung der korrekten Antwort..."
                />
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
            <button
              onClick={() => setShowNewForm(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Abbrechen
            </button>
            <button
              onClick={addQuestion}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Frage hinzufügen
            </button>
          </div>
        </div>
      )}

      {/* Filter und Ansicht */}
      <div className="bg-white rounded-lg border p-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-4">
            <h3 className="text-lg font-semibold">
              Fragen ({filteredQuestions.length} von {questions.length})
            </h3>
            
            {/* Ansichtsmodus */}
            <div className="flex border rounded-lg">
              {(['list', 'grid', 'compact'] as const).map(mode => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-3 py-1.5 text-sm transition-colors ${
                    viewMode === mode
                      ? 'bg-blue-600 text-white'
                      : 'hover:bg-gray-100'
                  } ${mode === 'list' ? 'rounded-l-lg' : mode === 'compact' ? 'rounded-r-lg' : ''}`}
                >
                  {mode === 'list' ? 'Liste' : mode === 'grid' ? 'Grid' : 'Kompakt'}
                </button>
              ))}
            </div>
          </div>
          
          {/* Sortierung */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="index">Nach Index</option>
            <option value="type">Nach Typ</option>
            <option value="difficulty">Nach Schwierigkeit</option>
          </select>
        </div>
        
        {/* Filter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Suche</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={filters.text}
                onChange={(e) => setFilters(prev => ({ ...prev, text: e.target.value }))}
                placeholder="Frage, Optionen..."
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Typ</label>
            <select
              value={filters.type}
              onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value as any }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Alle Typen</option>
              <option value="single">Single Choice</option>
              <option value="multiple">Multiple Choice</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Schwierigkeit</label>
            <select
              value={filters.difficulty}
              onChange={(e) => setFilters(prev => ({ ...prev, difficulty: e.target.value as any }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Alle</option>
              <option value="easy">Einfach</option>
              <option value="medium">Mittel</option>
              <option value="hard">Schwer</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Erklärung</label>
            <select
              value={filters.hasExplanation ? 'yes' : 'all'}
              onChange={(e) => setFilters(prev => ({ ...prev, hasExplanation: e.target.value === 'yes' }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Alle</option>
              <option value="yes">Mit Erklärung</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Korrekte Antworten</label>
            <select
              value={filters.correctCount}
              onChange={(e) => setFilters(prev => ({ ...prev, correctCount: e.target.value as any }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Alle</option>
              <option value="single">Einzelne</option>
              <option value="multiple">Mehrere</option>
            </select>
          </div>
        </div>
        
        {/* Fragenliste */}
        <div className="space-y-3">
          {sortedQuestions.map((question, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <QuestionEditor
                index={index}
                value={question}
                onChange={(updatedQuestion) => {
                  const newQuestions = [...questions];
                  newQuestions[index] = updatedQuestion;
                  setQuestions(newQuestions);
                }}
                onSave={async () => {
                  try {
                    const payload = {
                      question: question.question,
                      type: question.type,
                      options: question.options,
                      correct: question.correct || [],
                      explanation: question.explanation,
                      difficulty: question.difficulty
                    };
                    
                    await fetch(`/api/admin/questions/${index}`, {
                      method: 'PUT',
                      headers: { 'Content-Type': 'application/json', ...csrfHeader },
                      body: JSON.stringify(payload)
                    });
                    
                    await loadQuestions();
                  } catch (err) {
                    setError('Fehler beim Speichern der Frage');
                  }
                }}
                onDelete={async () => {
                  try {
                    await fetch(`/api/admin/questions/${index}`, {
                      method: 'DELETE',
                      headers: { 'Content-Type': 'application/json', ...csrfHeader }
                    });
                    
                    await loadQuestions();
                  } catch (err) {
                    setError('Fehler beim Löschen der Frage');
                  }
                }}
              />
            </div>
          ))}
          
          {sortedQuestions.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              {filters.text || filters.type !== 'all' || filters.difficulty !== 'all' || filters.hasExplanation || filters.correctCount !== 'all'
                ? 'Keine Fragen entsprechen den aktuellen Filtern'
                : 'Keine Fragen im Katalog vorhanden'
              }
            </div>
          )}
        </div>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="text-red-800">{error}</div>
        </div>
      )}
    </div>
  );
}



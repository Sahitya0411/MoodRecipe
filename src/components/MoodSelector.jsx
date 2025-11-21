import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function MoodSelector({ selectedMood, onMoodSelect }) {
  const [moods, setMoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadMoods = async () => {
      setLoading(true);
      setError('');
      const { data, error } = await supabase
        .from('moods')
        .select('id, label')
        .order('id');

      if (error) {
        setError('Failed to load moods');
        setMoods([]);
      } else {
        setMoods(data || []);
      }
      setLoading(false);
    };

    loadMoods();
  }, []);

  return (
    <section className="rounded-xl p-4 sm:p-6 border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white/70 dark:bg-[#0f0f10]/60 backdrop-blur animate-slide-up">
      <h2 className="text-lg font-semibold mb-3">Choose your mood</h2>
      {loading && (
        <p className="text-xs text-[#666] dark:text-[#8b8b8b] mb-2">Loading moods...</p>
      )}
      {error && (
        <p className="text-xs text-red-500 mb-2">{error}</p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {moods.map(mood => (
          <button
            key={mood.id}
            onClick={() => onMoodSelect(mood.id)}
            className={`card-hover rounded-xl text-left p-4 border ${
              selectedMood === mood.id
                ? 'border-indigo-500/70 bg-indigo-500/5 dark:bg-indigo-500/10 shadow-[0_0_0_1px_rgba(99,102,241,.3)]'
                : 'border-[#e5e5e5] dark:border-[#2a2a2a] hover:border-[#111111] dark:hover:border-[#3a3a3a] bg-white dark:bg-[#0c0c0d]'
            }`}
          >
            <div className="font-semibold">{mood.label.replace(/^[^\s]+\s/, '')}</div>
            <div className="text-xs text-[#666] dark:text-[#8b8b8b] mt-1">Tap to prefill helpful ingredients</div>
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-[#666] dark:text-[#8b8b8b]">
        We'll prefill ingredients that may support this mood. You can edit them before searching.
      </p>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  if (!lines.length) return [];

  const headers = lines[0].split(',').map(h => h.trim());
  const rows = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;

    const cols = [];
    let current = '';
    let inQuotes = false;

    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        cols.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }

    cols.push(current.trim());

    if (cols.length === headers.length) {
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = cols[idx];
      });
      rows.push(obj);
    }
  }

  return rows;
}

export default function About() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCsv = async () => {
      try {
        const res = await fetch('/MoodRecipe.csv');
        if (!res.ok) throw new Error('Failed to load CSV');
        const text = await res.text();
        const parsed = parseCsv(text);
        setRows(parsed);
      } catch (err) {
        setError(err?.message || 'Failed to load research data.');
      } finally {
        setLoading(false);
      }
    };

    loadCsv();
  }, []);

  return (
    <main className="max-w-6xl mx-auto px-4 pb-12 space-y-8">
      <section className="pt-8 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold tracking-wide">About MoodRecipe</h1>
          <Link
            to="/"
            className="px-3 py-1.5 text-sm rounded-lg border border-[#e5e5e5] dark:border-[#333] hover:bg-[#f5f5f5] dark:hover:bg-[#181818] transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
        <p className="text-sm text-[#444] dark:text-[#c2c2c2] max-w-3xl">
          MoodRecipe is a mood-aware recipe assistant. Instead of starting from "what&apos;s in my fridge?",
          it starts from "how am I feeling?". Behind the scenes, it uses research on nutrients,
          brain function, and emotional well-being to connect each mood with evidence-backed
          ingredients and recipes. The goal is not to "cure" emotions with food, but to make it
          easier to choose meals that support your mental and physical state.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Team</h2>
        <p className="text-sm text-[#444] dark:text-[#c2c2c2] max-w-3xl">
          MoodRecipe was created through collaboration between students and professor, combining
          application development, research, and computational gastronomy expertise.
        </p>
        <div
          className="grid gap-6 md:grid-cols-3"
          style={{ perspective: '1200px' }}
        >
          <article className="group relative rounded-2xl border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white/80 dark:bg-[#050505]/90 overflow-hidden shadow-sm card-3d">
            <div className="pt-6 pb-2 flex justify-center">
              <div className="h-24 w-24 rounded-full overflow-hidden border border-[#e5e5e5] dark:border-[#333] bg-[#111]">
                <img
                  src="/Dr_Ganesh_Bagler.jpg"
                  alt="Dr. Ganesh Bagler"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="px-4 pb-4 pt-1 space-y-1 text-center">
              <h3 className="text-base font-semibold">Dr. Ganesh Bagler</h3>
              <p className="text-xs uppercase tracking-wide text-[#777] dark:text-[#999]">
                Professor · Computational Gastronomy
              </p>
              <p className="text-sm text-[#444] dark:text-[#c2c2c2]">
                Faculty mentor providing guidance in computational gastronomy and access to
                <span className="font-medium"> RecipeDB</span>, the core dataset behind MoodRecipe.
              </p>
            </div>
          </article>

          <article className="group relative rounded-2xl border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white/80 dark:bg-[#050505]/90 overflow-hidden shadow-sm card-3d">
            <div className="pt-6 pb-2 flex justify-center">
              <div className="h-24 w-24 rounded-full overflow-hidden border border-[#e5e5e5] dark:border-[#333] bg-[#111]">
                <img
                  src="/Sahitya.png"
                  alt="Sahitya Sharma"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="px-4 pb-4 pt-1 space-y-1 text-center">
              <h3 className="text-base font-semibold">Sahitya Sharma</h3>
              <p className="text-xs uppercase tracking-wide text-[#777] dark:text-[#999]">
                Developer · Application
              </p>
              <p className="text-sm text-[#444] dark:text-[#c2c2c2]">
                Responsible for designing and developing the MoodRecipe web application and
                integrating the research-backed data into the user experience.
              </p>
            </div>
          </article>

          <article className="group relative rounded-2xl border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white/80 dark:bg-[#050505]/90 overflow-hidden shadow-sm card-3d">
            <div className="pt-6 pb-2 flex justify-center">
              <div className="h-24 w-24 rounded-full overflow-hidden border border-[#e5e5e5] dark:border-[#333] bg-[#111]">
                <img
                  src="/Tripti.jpg"
                  alt="Tripti Kashyap"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="px-4 pb-4 pt-1 space-y-1 text-center">
              <h3 className="text-base font-semibold">Tripti Kashyap</h3>
              <p className="text-xs uppercase tracking-wide text-[#777] dark:text-[#999]">
                Research · Mood &amp; Ingredients
              </p>
              <p className="text-sm text-[#444] dark:text-[#c2c2c2]">
                Focused on collecting and organizing scientific evidence that connects moods with
                supportive ingredients, forming the foundation of MoodRecipe recommendations.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Research-backed Mood &amp; Ingredient Mapping</h2>
        <p className="text-sm text-[#444] dark:text-[#c2c2c2] max-w-3xl">
          The table below is generated directly from the{' '}
          <a
            href="https://docs.google.com/spreadsheets/d/1f8GCnZKGVFl8NPL_WR61_HPP5DLrA6BEpEoeJ0jB358/edit?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 dark:text-blue-400 underline"
          >
            MoodRecipe
          </a>{' '}
          sheet. For each mood, it lists ingredients, links to research articles or trusted
          resources, and a short explanation of why that ingredient may help.
        </p>

        {loading && (
          <p className="text-sm text-[#666] dark:text-[#bbbbbb]">Loading research data...</p>
        )}

        {error && !loading && (
          <p className="text-sm text-red-500">{error}</p>
        )}

        {!loading && !error && rows.length > 0 && (
          <div className="overflow-x-auto border border-[#e5e5e5] dark:border-[#2a2a2a] rounded-xl">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-[#f5f5f5] dark:bg-[#121212]">
                <tr>
                  <th className="px-3 py-2 border-b border-[#e5e5e5] dark:border-[#2a2a2a]">Mood</th>
                  <th className="px-3 py-2 border-b border-[#e5e5e5] dark:border-[#2a2a2a]">Ingredient</th>
                  <th className="px-3 py-2 border-b border-[#e5e5e5] dark:border-[#2a2a2a]">Research Link</th>
                  <th className="px-3 py-2 border-b border-[#e5e5e5] dark:border-[#2a2a2a]">Why</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white dark:bg-[#050505]' : 'bg-[#fafafa] dark:bg-[#111111]'}>
                    <td className="px-3 py-2 align-top border-b border-[#f0f0f0] dark:border-[#1f1f1f]">
                      {row.Mood}
                    </td>
                    <td className="px-3 py-2 align-top border-b border-[#f0f0f0] dark:border-[#1f1f1f]">
                      {row.Ingredients}
                    </td>
                    <td className="px-3 py-2 align-top border-b border-[#f0f0f0] dark:border-[#1f1f1f]">
                      {row.Link ? (
                        <a
                          href={row.Link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 dark:text-blue-400 underline break-all"
                        >
                          {row.Link}
                        </a>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="px-3 py-2 align-top border-b border-[#f0f0f0] dark:border-[#1f1f1f] max-w-md">
                      {row.Why}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

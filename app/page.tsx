"use client";
import { useState } from "react";

export default function MusicPlaylistPage() {
  const [activity, setActivity] = useState("");
  const [mood, setMood] = useState("");
  const [genre, setGenre] = useState("");
  const [era, setEra] = useState("any");
  const [customVibe, setCustomVibe] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!activity && !customVibe) { setError("Please provide an activity or describe your vibe."); return; }
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activity, mood, genre, era, customVibe }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.playlist);
    } catch (e: any) { setError(e.message); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-4xl">🎵</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-fuchsia-500 bg-clip-text text-transparent">
              Music Playlist Generator
            </h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            AI-curated playlists for gaming sessions, workouts, study, or any activity.
          </p>
        </div>

        <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Activity / Context</label>
              <select value={activity} onChange={e => setActivity(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-500">
                <option value="">Select activity</option>
                <option value="gaming">🎮 Gaming Session</option>
                <option value="workout">💪 Workout / Cardio</option>
                <option value="study">📚 Studying / Focus</option>
                <option value="road-trip">🚗 Road Trip</option>
                <option value="chill">😌 Relaxing / Chill</option>
                <option value="party">🎉 Party / Social</option>
                <option value="coding">💻 Coding / Deep Work</option>
                <option value="morning">🌅 Morning Wake-Up</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Mood / Energy</label>
              <select value={mood} onChange={e => setMood(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-500">
                <option value="">Select mood</option>
                <option value="energetic">Energetic / Pumped</option>
                <option value="chill">Chill / Laid Back</option>
                <option value="epic">Epic / Dramatic</option>
                <option value="melancholic">Melancholic / Reflective</option>
                <option value="happy">Happy / Uplifting</option>
                <option value="dark">Dark / Intense</option>
                <option value="nostalgic">Nostalgic</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Preferred Genre</label>
              <select value={genre} onChange={e => setGenre(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-500">
                <option value="">Any genre</option>
                <option value="electronic">Electronic / EDM</option>
                <option value="rock">Rock / Metal</option>
                <option value="hip-hop">Hip-Hop / Rap</option>
                <option value="classical">Classical / Orchestral</option>
                <option value="indie">Indie / Alternative</option>
                <option value="jazz">Jazz / Blues</option>
                <option value="pop">Pop</option>
                <option value="world">World / Ethnic</option>
                <option value="lo-fi">Lo-Fi / Ambient</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Era Preference</label>
              <select value={era} onChange={e => setEra(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-500">
                <option value="any">Any Era</option>
                <option value="70s">70s</option>
                <option value="80s">80s</option>
                <option value="90s">90s</option>
                <option value="2000s">2000s</option>
                <option value="2010s">2010s</option>
                <option value="2020s">2020s</option>
                <option value="timeless">Timeless Classics</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Custom Vibe / Description</label>
            <textarea value={customVibe} onChange={e => setCustomVibe(e.target.value)} rows={3}
              placeholder="e.g., Intense boss fight music, or relaxing rain sounds with soft piano..."
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none" />
          </div>
          {error && <div className="bg-red-900/30 border border-red-800 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
          <button onClick={handleGenerate} disabled={loading}
            className="w-full bg-gradient-to-r from-pink-600 to-fuchsia-700 hover:from-pink-500 hover:to-fuchsia-600 disabled:opacity-50 text-white font-semibold py-4 rounded-xl transition-all text-lg shadow-lg shadow-pink-900/30">
            {loading ? "🎵 Generating playlist..." : "🎧 Generate Playlist"}
          </button>
        </div>

        {result && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-pink-300">Your AI Playlist</h2>
              <button onClick={() => navigator.clipboard.writeText(result)} className="text-sm text-gray-400 hover:text-white transition-colors">📋 Copy</button>
            </div>
            <pre className="whitespace-pre-wrap text-gray-300 font-sans text-sm leading-relaxed bg-gray-800/50 rounded-xl p-4 border border-gray-700">{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

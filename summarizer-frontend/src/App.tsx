import React, { useState } from 'react';

const MAX_CHARS = 50000;

const SUMMARY_LENGTHS = [
  { label: 'Short (1-2 sentences)', value: 'short' },
  { label: 'Medium (concise paragraph)', value: 'medium' },
];

const SUMMARY_FORMATS = [
  { label: 'Paragraph', value: 'paragraph' },
];

function App() {
  const [text, setText] = useState('');
  const [summaryLength, setSummaryLength] = useState('medium');
  const [summaryFormat] = useState('paragraph');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);

  const handleSummarize = async () => {
    setLoading(true);
    setError('');
    setSummary('');
    setFeedback(null);
    try {
      const res = await fetch('http://localhost:8000/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          summary_length: summaryLength,
          summary_format: summaryFormat,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.detail || 'Failed to summarize');
      }
      const data = await res.json();
      setSummary(data.summary);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (summary) {
      navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const handleDownload = () => {
    if (summary) {
      const blob = new Blob([summary], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'summary.txt';
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8 px-2">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-4 text-center">AI-Powered Content Summarizer</h1>
        <label className="block font-semibold mb-1">Paste your content below:</label>
        <textarea
          className="w-full border rounded p-2 mb-2 h-40 resize-vertical focus:outline-none focus:ring"
          maxLength={MAX_CHARS}
          value={text}
          onChange={e => setText(e.target.value)}
          disabled={loading}
        />
        <div className="text-right text-sm mb-2 text-gray-500">
          {text.length} / {MAX_CHARS} characters
        </div>
        <div className="flex flex-wrap gap-4 mb-4">
          <div>
            <label className="font-semibold mr-2">Summary Length:</label>
            {SUMMARY_LENGTHS.map(opt => (
              <label key={opt.value} className="mr-2">
                <input
                  type="radio"
                  name="summaryLength"
                  value={opt.value}
                  checked={summaryLength === opt.value}
                  onChange={() => setSummaryLength(opt.value)}
                  disabled={loading}
                />{' '}
                {opt.label}
              </label>
            ))}
          </div>
          <div>
            <label className="font-semibold mr-2">Format:</label>
            {SUMMARY_FORMATS.map(opt => (
              <label key={opt.value} className="mr-2">
                <input
                  type="radio"
                  name="summaryFormat"
                  value={opt.value}
                  checked={summaryFormat === opt.value}
                  disabled
                />{' '}
                {opt.label}
              </label>
            ))}
          </div>
        </div>
        <button
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded disabled:opacity-50 flex items-center justify-center"
          onClick={handleSummarize}
          disabled={loading || !text.trim()}
        >
          {loading ? (
            <span className="animate-spin mr-2">⏳</span>
          ) : (
            <span className="mr-2">📝</span>
          )}
          Summarize
        </button>
        {error && <div className="mt-4 text-red-600 text-center">{error}</div>}
        {summary && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="font-semibold">Summary ({summaryLength}, {summaryFormat})</div>
              <div className="flex gap-2">
                <button
                  className="px-2 py-1 bg-gray-200 rounded text-sm hover:bg-gray-300"
                  onClick={handleCopy}
                  disabled={copied}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <button
                  className="px-2 py-1 bg-gray-200 rounded text-sm hover:bg-gray-300"
                  onClick={handleDownload}
                >
                  Download
                </button>
              </div>
            </div>
            <textarea
              className="w-full border rounded p-2 bg-gray-100 text-gray-800 mb-2"
              value={summary}
              readOnly
              rows={Math.max(4, summary.split('\n').length)}
            />
            <div className="flex items-center gap-2 mt-2">
              <span>Was this summary helpful?</span>
              <button
                className={`text-xl ${feedback === 'up' ? 'text-green-600' : 'text-gray-400'}`}
                onClick={() => setFeedback('up')}
                disabled={!!feedback}
                aria-label="Thumbs up"
              >👍</button>
              <button
                className={`text-xl ${feedback === 'down' ? 'text-red-600' : 'text-gray-400'}`}
                onClick={() => setFeedback('down')}
                disabled={!!feedback}
                aria-label="Thumbs down"
              >👎</button>
              {feedback && (
                <span className="ml-2 text-sm text-gray-500">Thank you for your feedback!</span>
              )}
            </div>
          </div>
        )}
        <footer className="mt-8 text-center text-xs text-gray-400">
          No data is stored. <a href="#" className="underline">Privacy Policy</a>
        </footer>
      </div>
    </div>
  );
}

export default App;

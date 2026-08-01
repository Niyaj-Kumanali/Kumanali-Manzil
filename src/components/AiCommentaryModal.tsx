import React, { useState, useEffect } from 'react';
import { X, Sparkles, MessageSquare, Video, RefreshCw, Send, Check } from 'lucide-react';

interface AiCommentaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRoomName: string;
}

export const AiCommentaryModal: React.FC<AiCommentaryModalProps> = ({
  isOpen,
  onClose,
  currentRoomName,
}) => {
  const [activeTab, setActiveTab] = useState<'commentary' | 'video-prompt' | 'qa'>('commentary');
  const [commentary, setCommentary] = useState<string>('');
  const [videoPrompt, setVideoPrompt] = useState<string>('');
  const [question, setQuestion] = useState<string>('');
  const [qaHistory, setQaHistory] = useState<{ q: string; a: string }[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen && activeTab === 'commentary' && !commentary) {
      fetchCommentary();
    }
  }, [isOpen, activeTab, currentRoomName]);

  const fetchCommentary = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/gemini/commentary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomName: currentRoomName }),
      });
      const data = await res.json();
      setCommentary(data.text || 'No commentary available.');
    } catch (err) {
      setCommentary('Unable to fetch architectural commentary. Please check API connection.');
    } finally {
      setLoading(false);
    }
  };

  const fetchVideoPrompt = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/gemini/commentary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'video-prompt' }),
      });
      const data = await res.json();
      setVideoPrompt(data.text || 'No prompt generated.');
    } catch (err) {
      setVideoPrompt('Error generating AI video prompt.');
    } finally {
      setLoading(false);
    }
  };

  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || loading) return;

    const qText = question;
    setQuestion('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/commentary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomName: currentRoomName, question: qText }),
      });
      const data = await res.json();
      setQaHistory((prev) => [{ q: qText, a: data.text || 'No response.' }, ...prev]);
    } catch (err) {
      setQaHistory((prev) => [
        { q: qText, a: 'Error communicating with Gemini AI architect.' },
        ...prev,
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(videoPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 backdrop-blur-sm p-4">
      <div
        className="bg-stone-900 border border-stone-700 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-stone-950">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <div>
              <h2 className="text-base font-bold text-stone-100 uppercase tracking-wide">
                AI Architectural & Design Studio
              </h2>
              <p className="text-xs text-stone-400">
                15'5" × 50' Linear Residential Floor Plan Analysis
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-stone-800 bg-stone-950/50 px-6">
          <button
            onClick={() => setActiveTab('commentary')}
            className={`py-3 px-4 text-xs font-medium border-b-2 transition ${
              activeTab === 'commentary'
                ? 'border-amber-500 text-amber-400 font-bold'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            Room Critique ({currentRoomName})
          </button>
          <button
            onClick={() => {
              setActiveTab('video-prompt');
              if (!videoPrompt) fetchVideoPrompt();
            }}
            className={`py-3 px-4 text-xs font-medium border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'video-prompt'
                ? 'border-amber-500 text-amber-400 font-bold'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>AI Video Generator Prompt</span>
          </button>
          <button
            onClick={() => setActiveTab('qa')}
            className={`py-3 px-4 text-xs font-medium border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'qa'
                ? 'border-amber-500 text-amber-400 font-bold'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Ask Architect Q&A</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 overflow-y-auto flex-1 text-stone-200 text-sm leading-relaxed space-y-4">
          {loading && (
            <div className="flex flex-col items-center justify-center py-8 gap-3 text-stone-400">
              <RefreshCw className="w-6 h-6 animate-spin text-amber-500" />
              <p className="text-xs">Analyzing 15'5" x 50' architectural layout with Gemini...</p>
            </div>
          )}

          {!loading && activeTab === 'commentary' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Architectural Insights — {currentRoomName}
                </h3>
                <button
                  onClick={fetchCommentary}
                  className="flex items-center gap-1 text-xs text-stone-400 hover:text-amber-400 transition"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh Critique</span>
                </button>
              </div>
              <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700 whitespace-pre-wrap text-stone-200">
                {commentary || 'Click refresh to generate architectural commentary for this zone.'}
              </div>
            </div>
          )}

          {!loading && activeTab === 'video-prompt' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Veo / Runway / Luma AI Video Walkthrough Prompt
                </h3>
                <button
                  onClick={handleCopyPrompt}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-medium transition border border-amber-500/30"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <span>Copy Prompt</span>
                  )}
                </button>
              </div>
              <p className="text-xs text-stone-400">
                Use this AI prompt in video generation tools to recreate the exact 20-30s continuous single-shot architectural walkthrough of this 15'5" x 50' straight residential home:
              </p>
              <div className="p-4 rounded-xl bg-stone-950 font-mono text-xs text-stone-300 border border-stone-800 whitespace-pre-wrap select-all">
                {videoPrompt || 'Click generate to create an AI Video Prompt for this home.'}
              </div>
            </div>
          )}

          {activeTab === 'qa' && (
            <div className="flex flex-col h-full space-y-4">
              {/* Question Form */}
              <form onSubmit={handleAskQuestion} className="flex gap-2">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask about room widths, sofa placement, 4'6&quot; aisle, lighting..."
                  className="flex-1 bg-stone-950 border border-stone-700 rounded-xl px-4 py-2.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  disabled={loading || !question.trim()}
                  className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-950 rounded-xl font-bold text-xs transition flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Ask</span>
                </button>
              </form>

              {/* QA History */}
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {qaHistory.length === 0 && !loading && (
                  <p className="text-xs text-stone-500 text-center py-6">
                    No questions yet. Try asking: "Why is the dining table placed between the living sofa and kitchen aisle?"
                  </p>
                )}
                {qaHistory.map((item, i) => (
                  <div key={i} className="p-3 rounded-xl bg-stone-800/60 border border-stone-700/80 space-y-1.5">
                    <p className="text-xs font-semibold text-amber-400">Q: {item.q}</p>
                    <p className="text-xs text-stone-300 whitespace-pre-wrap leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

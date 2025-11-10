import React, { useState } from 'react';
import { Card } from '../components/Card';
import { MoodSelector } from '../components/MoodSelector';
import { PrimaryButton, GhostButton } from '../components/Buttons';

interface MoodEntry {
  id: string;
  date: Date;
  mood: number;
  note?: string;
}

export const MoodJournalScreen: React.FC = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMood, setSelectedMood] = useState<number>();
  const [note, setNote] = useState('');
  const [entries, setEntries] = useState<MoodEntry[]>([
    {
      id: '1',
      date: new Date('2025-11-09'),
      mood: 4,
      note: 'Had a good conversation with a classmate today!',
    },
    {
      id: '2',
      date: new Date('2025-11-08'),
      mood: 3,
    },
    {
      id: '3',
      date: new Date('2025-11-07'),
      mood: 2,
      note: 'Feeling a bit overwhelmed',
    },
  ]);

  const moodEmojis: { [key: number]: string } = {
    1: '😔',
    2: '😕',
    3: '😐',
    4: '🙂',
    5: '😊',
  };

  const handleSaveEntry = () => {
    if (!selectedMood) return;

    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      date: new Date(),
      mood: selectedMood,
      note: note.trim() || undefined,
    };

    setEntries([newEntry, ...entries]);
    setShowAddModal(false);
    setSelectedMood(undefined);
    setNote('');
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  return (
    <div className="min-h-screen bg-bg-main">
      <div className="px-6 py-8 space-y-6 max-w-lg mx-auto pb-24">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-text-main mb-2">Mood Journal</h1>
            <p className="text-text-soft">Optional. Track how you're feeling.</p>
          </div>
          <button
            onClick={() => (window.location.href = '/me')}
            className="text-primary text-sm hover:underline"
          >
            ← Back
          </button>
        </div>

        {/* Add entry button */}
        <PrimaryButton
          onClick={() => setShowAddModal(true)}
          fullWidth
          ariaLabel="Add mood entry"
        >
          + Add Entry
        </PrimaryButton>

        {/* Calendar view - simplified for now */}
        <Card padding="large">
          <h2 className="text-sm font-medium text-text-soft mb-3">This month</h2>
          <div className="grid grid-cols-7 gap-2">
            {[...Array(30)].map((_, i) => {
              const dayEntry = entries.find(
                (e) => e.date.getDate() === i + 1 && e.date.getMonth() === new Date().getMonth()
              );
              return (
                <div
                  key={i}
                  className={`
                    aspect-square rounded-lg flex items-center justify-center text-sm
                    ${dayEntry ? 'bg-primary-soft' : 'bg-gray-50'}
                  `}
                >
                  {dayEntry ? moodEmojis[dayEntry.mood] : i + 1}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Recent entries */}
        <div>
          <h2 className="text-lg font-semibold text-text-main mb-4">Recent Entries</h2>
          <div className="space-y-3">
            {entries.slice(0, 5).map((entry) => (
              <Card key={entry.id} padding="large">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{moodEmojis[entry.mood]}</div>
                  <div className="flex-1">
                    <p className="font-semibold text-text-main">{formatDate(entry.date)}</p>
                    {entry.note && (
                      <p className="text-sm text-text-soft mt-1">{entry.note}</p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Clear all data */}
        <button
          onClick={() => {
            if (window.confirm('Delete all mood journal entries? This cannot be undone.')) {
              setEntries([]);
            }
          }}
          className="text-sm text-danger hover:underline"
        >
          Delete all entries
        </button>
      </div>

      {/* Add entry modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-text-main">Add Entry</h2>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setSelectedMood(undefined);
                    setNote('');
                  }}
                  className="text-3xl text-text-soft hover:text-text-main"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-soft mb-3">
                  How are you feeling?
                </label>
                <MoodSelector
                  selectedMood={selectedMood}
                  onSelectMood={setSelectedMood}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-soft mb-2">
                  Want to add a note? (optional)
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="What's on your mind?"
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-primary focus:outline-none resize-none"
                />
              </div>

              <div className="flex gap-3">
                <GhostButton
                  onClick={() => {
                    setShowAddModal(false);
                    setSelectedMood(undefined);
                    setNote('');
                  }}
                >
                  Cancel
                </GhostButton>
                <div className="flex-1">
                  <PrimaryButton
                    onClick={handleSaveEntry}
                    disabled={!selectedMood}
                    fullWidth
                  >
                    Save Entry
                  </PrimaryButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

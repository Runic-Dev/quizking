import { ProgressRecord } from '../types/quiz';

interface HistoryViewProps {
  history: ProgressRecord[];
  onBack: () => void;
  onClearHistory: () => void;
  onDeleteRecord: (id: string) => void;
}

export function HistoryView({
  history,
  onBack,
  onClearHistory,
  onDeleteRecord,
}: HistoryViewProps) {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600 bg-green-100';
    if (percentage >= 70) return 'text-blue-600 bg-blue-100';
    if (percentage >= 50) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <span>&#8592;</span>
          Back
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Quiz History</h1>
        <div className="w-16" /> {/* Spacer for alignment */}
      </div>

      {history.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4 opacity-30">&#128202;</div>
          <p className="text-gray-500">No quiz history yet.</p>
          <p className="text-gray-400 text-sm mt-1">
            Complete a quiz to see your results here.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-3 mb-6">
            {history.map((record) => (
              <div
                key={record.id}
                className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:shadow-sm transition-shadow"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-800 truncate">
                    {record.quizName}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {formatDate(record.completedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span
                      className={`inline-block px-3 py-1 rounded-full font-medium ${getScoreColor(
                        record.percentage
                      )}`}
                    >
                      {record.percentage}%
                    </span>
                    <p className="text-xs text-gray-400 mt-1">
                      {record.correctAnswers}/{record.totalQuestions}
                    </p>
                  </div>
                  <button
                    onClick={() => onDeleteRecord(record.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-1"
                    title="Delete record"
                  >
                    &#128465;
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <button
              onClick={onClearHistory}
              className="text-sm text-red-500 hover:text-red-700 transition-colors"
            >
              Clear All History
            </button>
          </div>
        </>
      )}
    </div>
  );
}

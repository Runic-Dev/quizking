interface AnswerButtonProps {
  index: number;
  text: string;
  isSelected: boolean;
  isCorrect: boolean;
  isAnswered: boolean;
  correctIndex: number;
  onClick: () => void;
  disabled: boolean;
}

export function AnswerButton({
  index,
  text,
  isSelected,
  isCorrect,
  isAnswered,
  correctIndex,
  onClick,
  disabled,
}: AnswerButtonProps) {
  const getButtonClasses = () => {
    const base = 
      'w-full p-4 text-left rounded-lg border-2 transition-all duration-200 flex items-center gap-3 font-medium';
    
    if (!isAnswered) {
      return `${base} border-gray-200 hover:border-blue-400 hover:bg-blue-50 cursor-pointer bg-white`;
    }

    // After answering
    if (isSelected && isCorrect) {
      // Selected and correct - green
      return `${base} border-green-500 bg-green-100 text-green-800`;
    }
    
    if (isSelected && !isCorrect) {
      // Selected but wrong - red
      return `${base} border-red-500 bg-red-100 text-red-800`;
    }
    
    if (index === correctIndex) {
      // This is the correct answer (show it when user got wrong)
      return `${base} border-green-500 bg-green-100 text-green-800`;
    }

    // Other unselected options
    return `${base} border-gray-200 bg-gray-50 text-gray-400`;
  };

  const getKeyBadgeClasses = () => {
    const base = 'w-8 h-8 rounded flex items-center justify-center text-sm font-bold shrink-0';
    
    if (!isAnswered) {
      return `${base} bg-gray-100 text-gray-600`;
    }

    if ((isSelected && isCorrect) || index === correctIndex) {
      return `${base} bg-green-500 text-white`;
    }

    if (isSelected && !isCorrect) {
      return `${base} bg-red-500 text-white`;
    }

    return `${base} bg-gray-200 text-gray-400`;
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={getButtonClasses()}
    >
      <span className={getKeyBadgeClasses()}>{index + 1}</span>
      <span className="flex-1">{text}</span>
      {isAnswered && isSelected && isCorrect && (
        <span className="text-green-600 text-xl">&#10003;</span>
      )}
      {isAnswered && isSelected && !isCorrect && (
        <span className="text-red-600 text-xl">&#10007;</span>
      )}
      {isAnswered && !isSelected && index === correctIndex && (
        <span className="text-green-600 text-xl">&#10003;</span>
      )}
    </button>
  );
}

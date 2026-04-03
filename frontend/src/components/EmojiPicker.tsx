interface Emoji {
  emoji: string;
  label: string;
  score: number;
}

const emojis: Emoji[] = [
  { emoji: '😢', label: 'Very Sad', score: 1 },
  { emoji: '😞', label: 'Sad', score: 3 },
  { emoji: '😐', label: 'Okay', score: 5 },
  { emoji: '🙂', label: 'Good', score: 7 },
  { emoji: '😊', label: 'Happy', score: 8 },
  { emoji: '😄', label: 'Very Happy', score: 10 },
];

interface EmojiPickerProps {
  selected: number | null;
  onSelect: (score: number, emoji: string) => void;
}

export default function EmojiPicker({ selected, onSelect }: EmojiPickerProps) {
  return (
    <div className="emoji-picker">
      {emojis.map((e) => (
        <button
          key={e.score}
          className={`emoji-btn ${selected === e.score ? 'selected' : ''}`}
          onClick={() => onSelect(e.score, e.emoji)}
          title={e.label}
        >
          <span className="emoji-icon">{e.emoji}</span>
          <span className="emoji-label">{e.label}</span>
        </button>
      ))}
    </div>
  );
}

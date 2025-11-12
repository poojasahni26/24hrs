import { useEffect, useState } from 'react';

export default function StoryViewer({ stories, startIndex, onClose }) {
  const [index, setIndex] = useState(startIndex);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          if (index < stories.length - 1) setIndex(index + 1);
          else onClose();
        }
        return prev + 1;
      });
    }, 30); // 3 seconds total

    return () => clearInterval(interval);
  }, [index]);

  return (
    <div
      className="fixed top-0 left-0 w-full h-full bg-black flex flex-col items-center justify-center z-50"
      onClick={onClose}
    >
      <div className="flex gap-2 w-full px-4 mt-4">
        {stories.map((_, i) => (
          <div
            key={i}
            className="h-1 bg-white flex-1"
            style={{
              width: i === index ? `${progress}%` : i < index ? '100%' : '0%',
              transition: 'width 0.03s linear',
            }}
          />
        ))}
      </div>
      <img
        src={stories[index].image}
        alt="story"
        className="max-w-full max-h-full object-contain mt-8"
      />
    </div>
  );
}
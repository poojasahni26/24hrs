import { useState, useEffect } from 'react';

export default function useStories() {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('stories')) || [];
    const now = Date.now();
    const valid = stored.filter((s) => now - s.timestamp < 86400000);
    setStories(valid);
    localStorage.setItem('stories', JSON.stringify(valid));
  }, []);

  const addStory = (base64) => {
    const newStory = { id: Date.now(), image: base64, timestamp: Date.now() };
    const updated = [newStory, ...stories];
    setStories(updated);
    localStorage.setItem('stories', JSON.stringify(updated));
  };

  return { stories, addStory };
}
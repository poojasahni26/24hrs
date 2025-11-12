'use client';

import { useState } from 'react';
import StoryList from './src/components/StoryList';
import StoryUploader from './src/components/StoryUploader';
import StoryViewer from './src/components/StoryViewer';
import useStories from './src/hooks/useStories';

export default function Home() {
  const { stories, addStory } = useStories();
  const [viewingIndex, setViewingIndex] = useState(null);

  return (
    <main className="flex flex-col items-center justify-start min-h-screen bg-zinc-50 dark:bg-black p-4">
      <h1 className="text-2xl font-bold text-black dark:text-white mb-4">Your Stories</h1>
      <StoryList stories={stories} onSelect={setViewingIndex} />
      <StoryUploader onUpload={addStory} />
      {viewingIndex !== null && (
        <StoryViewer
          stories={stories}
          startIndex={viewingIndex}
          onClose={() => setViewingIndex(null)}
        />
      )}
    </main>
  );
}
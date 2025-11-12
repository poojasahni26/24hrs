import { useState } from 'react';
import useStories from './hooks/useStories';
import StoryList from './components/StoryList';
import StoryUploader from './components/StoryUploader';
import StoryViewer from './components/StoryViewer';
import './index.css';

function App() {
  const { stories, addStory } = useStories();
  const [viewingIndex, setViewingIndex] = useState(null);
  const expiryLimit = parseInt(process.env.NEXT_PUBLIC_STORY_EXPIRY || '86400000');

  return (
    <div className="container">
      <StoryList stories={stories} onSelect={setViewingIndex} />
      <StoryUploader onUpload={addStory} />
      {viewingIndex !== null && (
        <StoryViewer
          stories={stories}
          startIndex={viewingIndex}
          onClose={() => setViewingIndex(null)}
        />
      )}
    </div>
  );
}

export default App;
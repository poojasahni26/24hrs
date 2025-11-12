export default function StoryList({ stories, onSelect }) {
  return (
    <div className="flex gap-4 overflow-x-auto py-4">
      <div
        className="w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center text-xl cursor-pointer"
        onClick={() => alert('Use the + button below to upload a story')}
      >
        ＋
      </div>
      {stories.map((story, i) => (
        <div
          key={story.id}
          className="w-16 h-16 rounded-full overflow-hidden border-2 cursor-pointer"
          onClick={() => onSelect(i)}
        >
          <img src={story.image} alt="story" className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  );
}
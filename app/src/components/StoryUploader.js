export default function StoryUploader({ onUpload }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.src = reader.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = Math.min(img.width, 1080);
        canvas.height = Math.min(img.height, 1920);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const resized = canvas.toDataURL('image/jpeg');
        onUpload(resized);
      };
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="mt-4">
      <label className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-full">
        ＋ Add Story
        <input type="file" accept="image/*" onChange={handleFile} hidden />
      </label>
    </div>
  );
}
import { useState, useEffect } from "react";

function EmojiCounter({ pic: selectedEmoji }) {
  const [image, setImage] = useState("❤️");
  const [count, setCount] = useState(0);

  useEffect(() => {
    const emojiImages = {
      Love: "❤️",
      Sad: "😢",
      Like: "👍",
    };

    setImage(emojiImages[selectedEmoji] || "❤️");
  }, [selectedEmoji]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="App">
      <p>
        {selectedEmoji}{" "}
        <button type="button" onClick={handleClick}>
          {count} {image}
        </button>
      </p>
    </div>
  );
}

export default EmojiCounter;

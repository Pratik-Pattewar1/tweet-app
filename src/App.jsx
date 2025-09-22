import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from "react-router-dom";
import "./index.css";  

const Alert = ({ message, onClose }) => {
  if (!message) return null;
  setTimeout(onClose, 2000);
  return (
    <div className="bg-green-800 text-white p-2 fixed top-4 left-1/2 transform -translate-x-1/2">
      {message}
    </div>
  );
};

const MainPage = ({ tweets, setTweets }) => {
  const navigate = useNavigate();
  const likedTweets = tweets.filter((tweet) => tweet.liked);

  const toggleLike = (id) => {
    setTweets((prev) =>
      prev.map((tweet) =>
        tweet.id === id ? { ...tweet, liked: !tweet.liked } : tweet
      )
    );
    alert(` You liked tweet with id ${id}!`);
  };

  const removeTweet = (id) => {
    setTweets((prev) => prev.filter((tweet) => tweet.id !== id));
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4 text-center">Simple Tweet</h1>
      <div className="flex justify-center gap-2">
        <button onClick={() => navigate("/add")} className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Tweet
        </button>
        {likedTweets.length > 0 && (
          <button onClick={() => navigate("/liked")} className="bg-green-500 text-white px-4 py-2 rounded">
            Go to Liked
          </button>
        )}
      </div>
      <div className="mt-4">
        {tweets.length === 0 ? <p>No tweets yet.</p> : tweets.map((tweet) => (
          <div key={tweet.id} className="border p-2 my-2 flex justify-between items-center cursor-pointer"
            onClick={() => navigate(`/edit/${tweet.id}`)}
          >
            <span>{tweet.text}</span>
            <div>
              <button
                onClick={(e) => { e.stopPropagation(); toggleLike(tweet.id); }}
                className={`px-2 py-1 rounded ${tweet.liked ? "bg-red-500 text-white" : "bg-gray-300"}`}
              >
                {tweet.liked ? "Unlike" : "Like"}
              </button>
              <button onClick={(e) => { e.stopPropagation(); removeTweet(tweet.id); }}
                className="ml-2 bg-gray-500 text-white px-2 py-1 rounded">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AddTweetPage = ({ tweets, setTweets }) => {
  const [text, setText] = useState("");
  const navigate = useNavigate();
  const [alert, setAlert] = useState("");

  const handleSave = () => {
    if (!text.trim() || text.length > 140) return;
    if (tweets.some((tweet) => tweet.text === text)) {
      setAlert("Error! You can't tweet about that");
      return;
    }
    setTweets([...tweets, { id: Date.now(), text, liked: false }]);
    navigate("/");
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Add Tweet</h1>
      <Alert message={alert} onClose={() => setAlert("")} />
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full border p-2 mb-2"
        placeholder="Write your tweet..."
      />
      <div>
        <button onClick={() => navigate("/")} className="bg-gray-500 text-white px-4 py-2 rounded mr-2">
          Cancel
        </button>
        <button onClick={handleSave} className="bg-green-500 text-white px-4 py-2 rounded">
          Save
        </button>
      </div>
    </div>
  );
};

const EditTweetPage = ({ tweets, setTweets }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const tweet = tweets.find((t) => t.id === parseInt(id));
  const [text, setText] = useState(tweet ? tweet.text : "");
  const [alert, setAlert] = useState("");

  const handleSave = () => {
    if (!text.trim() || text.length > 140) return;
    if (tweets.some((t) => t.text === text && t.id !== parseInt(id))) {
      setAlert("Error! You can't tweet about that");
      return;
    }
    setTweets((prev) =>
      prev.map((t) => (t.id === parseInt(id) ? { ...t, text } : t))
    );
    navigate("/");
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Edit Tweet</h1>
      <Alert message={alert} onClose={() => setAlert("")} />
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full border p-2 mb-2"
      />
      <div>
        <button onClick={() => navigate("/")} className="bg-gray-500 text-white px-4 py-2 rounded mr-2">
          Cancel
        </button>
        <button onClick={handleSave} className="bg-green-500 text-white px-4 py-2 rounded">
          Save
        </button>
      </div>
    </div>
  );
};

const LikedTweetsPage = ({ tweets, setTweets }) => {
  const navigate = useNavigate();
  const likedTweets = tweets.filter((tweet) => tweet.liked);

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Liked Tweets</h1>
      <button onClick={() => navigate("/")} className="bg-blue-500 text-white px-4 py-2 rounded mb-4">
        Back to Main
      </button>
      <div>
        {likedTweets.length === 0 ? <p>No liked tweets.</p> : likedTweets.map((tweet) => (
          <div key={tweet.id} className="border p-2 my-2">{tweet.text}</div>
        ))}
      </div>
    </div>
  );
};

export default function TweetApp() {
  const [tweets, setTweets] = useState([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage tweets={tweets} setTweets={setTweets} />} />
        <Route path="/add" element={<AddTweetPage tweets={tweets} setTweets={setTweets} />} />
        <Route path="/edit/:id" element={<EditTweetPage tweets={tweets} setTweets={setTweets} />} />
        <Route path="/liked" element={<LikedTweetsPage tweets={tweets} setTweets={setTweets} />} />
      </Routes>
    </Router>
  );
}

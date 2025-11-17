import { useEffect, useState } from "react";

function QuoteCard() {
  const [quotes, setQuotes] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [todayImage, setTodayImage] = useState("");

  // Daily images
  const images = [
    "/image/1.avif",
    "/image/2.avif",
    "/image/3.avif",
    "/image/4.avif",
    "/image/5.avif",
  ];

  // Fetch random quote
  const getquotes = async () => {
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json();
    setQuotes(data.slip.advice);
  };

  // Save favorite quote
  const saveFavQuotes = () => {
    if (favorites.includes(quotes)) {
      alert("This quote is already saved!");
      return;
    }

    const updated = [...favorites, quotes];
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  // Reset all
  const resetFavorites = () => {
    setFavorites([]);
    localStorage.removeItem("favorites");
  };

  // Copy quote
  const copyFavQuote = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied!");
  };

  // Delete quote
  const deleteFavQuote = (quoteToDelete) => {
    const updated = favorites.filter((fav) => fav !== quoteToDelete);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  useEffect(() => {
    getquotes();

    const saved = JSON.parse(localStorage.getItem("favorites"));
    if (saved) setFavorites(saved);

    // daily image logic
    const day = new Date().getDate();
    const index = day % images.length;
    setTodayImage(images[index]);
  }, []);

  return (
    <div className="relative min-h-screen w-full">
      <img
        src={todayImage}
        className="absolute top-0 left-0 h-full w-full object-cover"
        alt="Daily"
      />
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      <div className="relative z-10 max-w-2xl mx-auto pt-24 pb-20 text-center text-white px-4">
        <h1 className="text-4xl font-bold mb-4 tracking-wide drop-shadow-lg">
          Motivational Dashboard
        </h1>

        <p className="text-xl font-light mb-8 leading-relaxed">{quotes}</p>

        <div className="flex  gap-4 items-center">
          <Button onClick={getquotes} label="Change Quote" color="orange" />
          <Button onClick={saveFavQuotes} label="Save Quote" color="green" />
          <Button
            onClick={resetFavorites}
            label="Reset Favorites"
            color="red"
          />
        </div>

        <div className="mt-12 bg-white/10 backdrop-blur-md shadow-xl p-6 rounded-2xl">
          <h2 className="text-2xl font-semibold mb-4">Your Favorite Quotes</h2>

          {favorites.length === 0 ? (
            <p className="text-gray-300 text-lg">No favorites saved yet.</p>
          ) : (
            <ul className="space-y-4">
              {favorites.map((fav, index) => (
                <li
                  key={index}
                  className="bg-white/20 p-4 rounded-xl shadow-lg text-left"
                >
                  <p className="text-lg mb-3">{fav}</p>

                  <div className="flex gap-3">
                    <SmallBtn
                      label="Copy"
                      color="blue"
                      onClick={() => copyFavQuote(fav)}
                    />
                    <SmallBtn
                      label="Delete"
                      color="red"
                      onClick={() => deleteFavQuote(fav)}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

// Buttons Component

function Button({ label, onClick, color }) {
  const colors = {
    orange: "from-orange-500 to-red-500",
    green: "from-green-500 to-emerald-600",
    red: "from-red-600 to-red-800",
  };

  return (
    <button
      onClick={onClick}
      className={`px-8 py-3 rounded-xl text-lg font-semibold bg-gradient-to-r ${colors[color]} shadow-lg hover:scale-105 active:scale-95 transition`}
    >
      {label}
    </button>
  );
}

function SmallBtn({ label, onClick, color }) {
  const colors = {
    blue: "bg-blue-600",
    red: "bg-red-600",
  };

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm rounded-lg ${colors[color]} hover:opacity-80 transition`}
    >
      {label}
    </button>
  );
}

// App component
function App() {
  return <QuoteCard />;
}

export default App;

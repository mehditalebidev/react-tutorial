import { useState } from 'react';

const Card = ({ title }) => {
  const [hasLiked, setHasLiked] = useState(false);
  return (
    <div className="card">
      <h2>{title}</h2 >

      <button onClick={() => setHasLiked(!hasLiked)}>
        {hasLiked ? '❤️' : '🤍'}
      </button>
    </div>
  );
};

const App = () => {

  return (
    <div className="card-container">
      <Card title="Jackson Blackson" />
      <Card title="Dwaynus Johannus" />
      <Card title="Big black Wok" />
    </div>
  );
};

export default App;

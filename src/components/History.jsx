import React from 'react';

const History = ({ history }) => {
  return (
    <div className="history">
      <h2>History</h2>
      {history.length > 0 ? (
        <ul>
          {history.map((item, index) => (
            <li key={index}>
              <img src={item.url} alt={`History ${index}`} width="100" />
              <span> {item.breeds[0].name} </span>
            </li>
          ))}
        </ul>
      ) : (
        <p>No history yet.</p>
      )}
    </div>
  );
};

export default History;

import React, { useState, useEffect } from 'react';

const ItemDisplay = ({ accessKey, banList, addToBanList, addToHistory }) => {
  const [item, setItem] = useState(null);

  const fetchItem = async () => {
    try {
      const response = await fetch(`https://api.thedogapi.com/v1/images/search?api_key=${accessKey}`);
      const data = await response.json();
      const breed = data[0].breeds[0];
      if (!banList.includes(breed.name) && (!breed.origin || !banList.includes(breed.origin)) && !banList.includes(breed.temperament)) {
        setItem(data[0]);
        addToHistory(data[0]);
      } else {
        fetchItem(); // Fetch another item if the current one is banned
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchItem();
  }, [banList]);

  return (
    <div>
      <button onClick={fetchItem}>Generate</button>
      {item && (
        <div>
          <img src={item.url} alt={item.breeds[0].name} width="300" />
          <p>
            Name: <button onClick={() => addToBanList(item.breeds[0].name)}>{item.breeds[0].name}</button>
          </p>
          {item.breeds[0].origin && (
            <p>
              Origin: <button onClick={() => addToBanList(item.breeds[0].origin)}>{item.breeds[0].origin}</button>
            </p>
          )}
          <p>
            Temperament: <button onClick={() => addToBanList(item.breeds[0].temperament)}>{item.breeds[0].temperament}</button>
          </p>
        </div>
      )}
    </div>
  );
};

export default ItemDisplay;

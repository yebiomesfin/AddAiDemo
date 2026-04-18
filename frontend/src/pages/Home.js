import React from 'react';
import ItemList from '../components/ItemList';

function Home() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>AddAiDemo</h1>
      <ItemList />
    </div>
  );
}

export default Home;

import React from 'react';
import SimpleAuth from './SimpleAuth';

const App: React.FC = () => {
  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '2rem' }}>JWT Auth Demo</h1>
      <SimpleAuth />
    </div>
  );
};

export default App;

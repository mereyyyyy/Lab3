import { useState } from 'react';
import UserProfile from './UserProfille';

function App() {
  const [userId, setUserId] = useState<number>(1);

  return (
    <div>
      <button onClick={() => setUserId(1)}>User 1</button>
      <button onClick={() => setUserId(2)}>User 2</button>
      <button onClick={() => setUserId(3)}>User 3</button>

      <UserProfile userId={userId} />
    </div>
  );
}

export default App;

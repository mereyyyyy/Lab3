import { useState } from "react";
import UserProfile from "./UserProfille.tsx";

function ParentComponent() {
  const [userId, setUserId] = useState(1);

  return (
    <div>
      <button onClick={() => setUserId(1)}>User 1</button>
      <button onClick={() => setUserId(2)}>User 2</button>
      <button onClick={() => setUserId(3)}>User 3</button>

      <UserProfile userId={userId} />
    </div>
  );
}

export default ParentComponent;

import { useState } from "react";

function Tiriye() {
  const [count, setCount] = useState(0);
  
  

    return (
      <div>
        <h2>Tiriye : {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increase</button>
      </div>
    );
}
export default Tiriye
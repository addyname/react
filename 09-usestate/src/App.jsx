/*
1. useState - state ko manage karne ke liye. 

2. useEffect - side effects handle karne ke liye (jaise API call, DOM manipulation, event listener).

3. useContext - global state ko consume karne ke liye without prop drilling.

4. useReducer - complex state management ke liye (Redux jaisa chhota version).

5. useRef - mutable values hold karne ke liye jo re-render trigger na karein, ya DOM access karne ke liye.

6. useMemo & useCallback - optimization ke liye, unnecessary re-renders avoid karne ke liye.
*/

import { useState } from "react"

const App = () => {
  const [name, setName] = useState('Adnan');
  const [age, setAge] = useState(25);

  function change(){
    setName('Zaid')
    setAge(26)
  }

  return (
    <>
    <h1>I am {name} Ahmad</h1>
    <h2>I am {age} years old</h2>
    <button onClick={change}>Change</button>
    </>
  )
}

export default App


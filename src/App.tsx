import { useState } from 'react';
import './App.css'
import Posts from './Posts';
import CreatePost from './components/CreatePost';



function App() {
  const [ isMounted, setIsMounted ] = useState(false);


  return (
    <>
    <div>Welcome to my App!</div>
    <button onClick={()=> setIsMounted(!isMounted )} >Toggle</button>
    <div>
      {isMounted &&  <Posts />
      }
    </div>  

    <CreatePost/>
    </>
  )

 

}

export default App

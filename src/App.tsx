import { useQueries, useQuery, useSuspenseQuery } from '@tanstack/react-query'
import './App.css'
import { useState } from 'react'
import { createToDoQueryOptions } from './queryOptions/createTodoQueryOptions';



function App() {

  const [ id, setId ] = useState(1);
  const [ on, setOn ] = useState(true);


  
  // const { data, isPending, refetch, isFetching, error } = useQuery(createToDoQueryOptions(id));
  const { data, isPending, refetch, isFetching, error } = useSuspenseQuery(createToDoQueryOptions(id));

  // const [{data}, result2, result3 ] = useQueries({ 
  // queries:[createToDoQueryOptions(),createToDoQueryOptions(), createToDoQueryOptions(), createToDoQueryOptions()]
  // })


  if(error){
    alert('Something went wrong')
  }

  return (
    <>
      <div>
         Welcome to Tanstack Query!
      </div>
      <div className='read-the-docs'>
       { isFetching ? "Loading..." : JSON.stringify(data?.slice(0,10))}
      </div>
        <button onClick={()=> setId((prev)=> prev + 1)}>Increment ID</button>
    </>
  )

 

}

export default App

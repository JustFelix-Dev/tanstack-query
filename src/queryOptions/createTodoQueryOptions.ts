import { queryOptions } from "@tanstack/react-query"

export const createToDoQueryOptions = ( id:number ) => {
    return queryOptions({
        queryKey: ["todos", id],
        queryFn: ()=> getTodos(id), 
        staleTime: 1000 * 60, // 1 minute
        retry: 1,
        refetchOnWindowFocus: false,
        // enabled: !!id,
              })
}

const getTodos = async(id: number ): Promise<Todo[]> =>{
    const response  = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${id}`)
    return await response.json()
  }

interface Todo {
userId: number;
id: number;
title: string;
completed: boolean;
}
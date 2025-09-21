import { useMutation } from '@tanstack/react-query';
import React, { useState } from 'react'

const CreatePost = () => {
    const [ title, setTitle ] = useState('');

    const createPost = async (newPost: any )=>{
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newPost)
        });
        if(!response.ok){
            throw new Error('Network response was not ok')
        }
        return response.json();

    }

    const { mutate } = useMutation({ mutationFn: createPost})

    const handleSubmit =(e)=>{
        e.preventDefault()
        mutate({ title, body: 'This is a new post'})

    }
  return (
    <form>
        <input 
            type="text" 
            value={title} 
            onChange={(e)=> setTitle(e.target.value)} 
            placeholder="Post Title" 
        />
        <button type="submit" onClick={handleSubmit} >Create Post</button>
    </form>
  )
}

export default CreatePost
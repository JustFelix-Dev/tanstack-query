import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react'

const CreatePost = () => {
    const [ title, setTitle ] = useState('');
    const queryClient = useQueryClient();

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

    const { mutate } = useMutation({ mutationFn: createPost,
    //      onSuccess: (data)=>{
    //     console.log('Post created successfully:', data);
    //     // Invalidate and refetch
    //     queryClient.invalidateQueries({ queryKey: ['todos'] });
    //     setTitle('');

    // },
    onMutate: async( newPost )=>{
        await queryClient.cancelQueries(['todos']);
        const  previousData = queryClient.getQueryData(['todos']);
        queryClient.setQueryData(['todos'], (oldData: any )=> [...(oldData || []), { id: Date.now(), ...newPost }]);
        return { previousData };
        console.log('Creating post...');
    }
    , onError: (error, newPost, context )=>{
        console.error('Error creating post:', error);
        queryClient.setQueryData(['todos'], context?.previousData);
    }
    });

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
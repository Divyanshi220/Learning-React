import { createContext, useEffect, useReducer, useState } from "react";

const DEFAULT_CONTEXT = {
    postList: [],
    addPost: () => {},
    fetching:false,
    deletePost: () => {}
}

export const PostList = createContext(
    DEFAULT_CONTEXT
);

const postListReducer = (currPostList,action) => {
    let newPostList = currPostList;
    if(action.type === 'DELETE_POST'){
        newPostList = currPostList.filter(
            post => post.id !==action.payload.postId
        )
    }else if(action.type === "ADD_INITIAL_POSTS"){
        newPostList = action.payload.posts;
    }else if(action.type === "ADD_POST"){
        newPostList= [action.payload,...currPostList]
    }
    return newPostList;
}

export const PostListProvider = ({children}) => {
    const [postList,dispatchPostList]=useReducer(postListReducer,[]);
    const [ fetching, setFetching ] =useState(false);
    
    

    const addPost = (post) => {
        dispatchPostList({
            type: 'ADD_POST',
            payload : post
        })
        // console.log(`${userId},${postTitle},${postBody},${reactions},${tags}`)
    }

    const addInitialPosts = (posts) => {
        dispatchPostList({
            type: 'ADD_INITIAL_POSTS',
            payload : {
                posts
            }
        })
    }

    const deletePost = (postId) => {
        dispatchPostList({
            type: "DELETE_POST",
            payload: {
                postId,
            },
        });
    }

    useEffect(() =>{
        setFetching(true);
        console.log('fetch started')
        const controller = new AbortController();
        const signal = controller.signal;
        fetch("https://dummyjson.com/posts")
            .then((res) => res.json())
            .then(data => {
                addInitialPosts(data.posts)
                setFetching(false);
                console.log('fetch returned')
            });
            console.log('fetch ended')
            return ()=>{
                // console.log("clearing up useEffect")
                controller.abort();
            }
    },[])

    return (
    <PostList.Provider value={{
        postList,
        addPost,
        fetching,
        deletePost
    }}>
        {children}
    </PostList.Provider>
    )
}

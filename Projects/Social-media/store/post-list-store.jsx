import { createContext, useReducer } from "react";

const DEFAULT_CONTEXT = {
    postList:[],
    addPost:()=>{},
    deletePost:()=>{}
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
    }else if(action.type === "ADD_POST"){
        newPostList= [action.payload,...currPostList]
    }
    return newPostList;
}

export const PostListProvider = ({children}) => {
    const [postList,dispatchPostList]=useReducer(postListReducer,DEFAULT_POST_LIST);

    const addPost = (userId,postTitle,postBody,reactions,tags) => {
        dispatchPostList({
            type: 'ADD_POST',
            payload : {
                id : Date.now(),
                title : postTitle,
                body : postBody,
                reaction : reactions,
                userId : userId,
                tags : tags
            }
        })
        // console.log(`${userId},${postTitle},${postBody},${reactions},${tags}`)
    }

    const deletePost = (postId) => {
        dispatchPostList({
            type: "DELETE_POST",
            payload: {
                postId,
            },
        });
    }

    return (
    <PostList.Provider value={{
        postList,
        addPost,
        deletePost
    }}>
        {children}
    </PostList.Provider>
    )
}

const DEFAULT_POST_LIST = [
    {
    id : '1',
    title : 'Going To Mumbai',
    body : 'Hi, I am going to Mumbai',
    reaction : 2,
    userId : 'user-9',
    tags : ['vacation','mumbai','enjoying']
    },
    {
    id : '2',
    title : 'Pass ho bhai',
    body : 'itni masti ke baad bh pass ho gye',
    reaction : 14,
    userId : 'user-12',
    tags : ['graduating','unbelievable','enjoying']
    }
]

import { useContext, useEffect, useState } from "react";
import { PostList as PostListData } from "../store/post-list-store";
import LoadingSpinner from "./LoadingSpinner";
import Post from "./Post";
import WelcomeMsg from "./WelcomeMsg";

const PostList = () => {
    const { postList, addInitialPosts } = useContext(PostListData);
    const [ fetching, setFetching ] =useState(false);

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
    return(
    <>
    {fetching && <LoadingSpinner></LoadingSpinner>}
    {
        !fetching && postList.length === 0 && <WelcomeMsg></WelcomeMsg>
    }
    {!fetching && postList.map((post)=>(
        <Post key={post.id} post={post} />
        ))}
    </>
    );
}
export default PostList;
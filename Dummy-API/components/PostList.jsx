import { useContext, useEffect } from "react";
import { PostList as PostListData } from "../store/post-list-store";
import Post from "./Post";
import WelcomeMsg from "./WelcomeMsg";

const PostList = () => {
    const { postList, addInitialPosts } = useContext(PostListData);
//     const [dataFetched,setDataFetched] = useState(false);

useEffect(() =>{
    fetch("https://dummyjson.com/posts")
        .then((res) => res.json())
        .then(data => {
            addInitialPosts(data.posts)
        });
},[])

// if(!dataFetched){
//     fetch("https://dummyjson.com/posts")
//         .then((res) => res.json())
//         .then(data => {
//             addInitialPosts(data.posts)
//         });
//         setDataFetched(true);
// }

    const handleGetPostsClick = () => {
        fetch("https://dummyjson.com/posts")
        .then((res) => res.json())
        .then(data => {
            addInitialPosts(data.posts)
        });
    };

    return(
    <>
    {
        postList.length === 0 && <WelcomeMsg onGetPostsClick={handleGetPostsClick}></WelcomeMsg>
    }
    {postList.map((post)=>(
        <Post key={post.id} post={post} />
        ))}
    </>
    );
}
export default PostList;
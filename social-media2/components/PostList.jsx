import { useContext } from "react";
import { PostList as PostListData } from "../store/post-list-store";
import LoadingSpinner from "./LoadingSpinner";
import Post from "./Post";
import WelcomeMsg from "./WelcomeMsg";

const PostList = () => {
    const { postList, fetching } = useContext(PostListData);

    return(
    <>
    {fetching && <LoadingSpinner></LoadingSpinner>}
    {!fetching && postList.length === 0 && <WelcomeMsg></WelcomeMsg>}
    {!fetching && postList.map((post)=>(<Post key={post.id} post={post} />))}
    </>
    );
}
export default PostList;
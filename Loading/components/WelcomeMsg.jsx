const WelcomeMsg = ({onGetPostsClick}) => {
    return (
        <center>
            <h1 className="welcome-message">There are no post</h1>
            <button type="button"
            onClick={onGetPostsClick}
            className="btn btn-primary">
                Get Posts From Server
            </button>
        </center>
    )
}
export default WelcomeMsg
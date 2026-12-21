import React, { useEffect } from "react";
import { Container, Cobutton } from "../components/indexs";
import { useNavigate, useParams, Link } from "react-router-dom";
import parse from "html-react-parser";
import { addComment, setComment , removeComment , updatetComment } from "../slices/commentSlice";
import service from "../appwrite/databasesConfig";
import { useSelector, useDispatch } from "react-redux";
import CommentButton from "../components/CommentButton";
import CommentBoxSection from "../components/CommentBoxSection";
import CommentsList from "../components/CommentsLists";
export default function PostPage() {
  const [click, setclick] = React.useState();
  const AllComments = useSelector((state) => state.comment?.comments ?? []);
  const [post, setpost] = React.useState(null);
  const dispatch = useDispatch();
  const { slug } = useParams();
  const naviforce = useNavigate();
  const userData = useSelector((state) => state.auth?.userData);
  const isAuthor = post && userData ? userData.$id === post.userId : false;
  useEffect(() => {
    if(!post?.$id) return;
     dispatch(setComment([]));
    service
      .getComments(post.$id)
      .then((result) => {
        dispatch(setComment(result.rows));
      })
      .catch((error) => {
        console.log(error);
        dispatch(setComment([]));
      });
  }, [post?.$id, dispatch]);
  useEffect(() => {
    let cancelled = false;

    const fetchPost = async () => {
      try {
        const result = await service.getPost({
          rowId: slug,
        });

        if (!cancelled) {
          if (result) {
            setpost(result);
          } else {
            naviforce("/");
          }
        }
      } catch (error) {
        console.error("Get post error:", error);

        if (!cancelled) {
          naviforce("/");
        }
      }
    };

    if (slug) {
      fetchPost();
    }

    return () => {
      cancelled = true;
    };
  }, [slug, naviforce]);
  useEffect(() => {
    if(!post?.$id || !userData?.$id) return;
      const registerView = async () => {
         await service.createView(userData.$id , post.$id)
         .catch((error) => {
          console.log(error);
          
         })

      }
      const timerId = setTimeout(registerView , 3000);

      return  () => {
          clearTimeout(timerId);
      }
  } ,[userData?.$id , post?.$id])
  const deletepost = async () => {
    try {
      const status = await service.deletePost({
        rowId: post.$id,
      });

      if (status) {
        if (post.featuredImage) {
          await service.deleteFile({
            fileId: post.featuredImage,
          });
        }

        naviforce("/");
      }
    } catch (error) {
      console.error("Delete post error:", error);
    }
  };
  const AddComment = async (comment) => {
    try {
      const result = await service.createComment(
        userData.$id,
        post.$id,
        comment,
      );
      dispatch(addComment(result));
    } catch (error) {
      console.log(error);
    }
  };
  const deleteComment = async (commentId) => {
    try {
        const result = await service.deleteComment(
            commentId
        )
        dispatch(removeComment(result));
    } catch (error) {
        console.log(error);
        
    }
  }
  const updateComment = async (comment) => {
    try {
        const result = await service.updateComment(
            comment.$id,
            comment.comment
        )
        dispatch(updatetComment(result))
    } catch (error) {
        console.log(error);
        
    }
  }
  return post ? (
    <div className="min-h-screen bg-gray-100 dark:bg-zinc-900 py-10 px-4 sm:px-6">
      <Container>
        <div
          className="
                max-w-5xl mx-auto
                bg-white
                dark:bg-zinc-700
                rounded-3xl
                overflow-hidden
                border accent-border
                shadow-xl accent-shadow
            "
        >
          {/* Featured Image */}
          <div className="relative w-full h-64 sm:h-80 dark:bg-zinc-700 bg-gray-200">
            <img
              src={service.getPreviewFile({
                fileId: post.featuredImage,
              })}
              alt={post.title}
              className="w-full h-full object-cover"
            />

            <div
              className="
                        absolute inset-0
                
                        from-black/40 to-transparent
                    "
            />

            {/* Author Actions */}
            {isAuthor && (
              <div
                className="
                            absolute top-4 right-4
                            flex gap-2
                            bg-white/90 dark:bg-zinc-700 backdrop-blur-md
                            p-2 rounded-xl shadow-lg
                        "
              >
                <Link to={`/edit-post/${post.$id}`}>
                  <Cobutton
                    className="
                                        h-10 px-5 rounded-lg
                                        bg-green-700 text-white
                                        hover:bg-green-600
                                        transition-all
                                    "
                  >
                    Update
                  </Cobutton>
                </Link>

                <Cobutton
                  type="button"
                  onClick={deletepost}
                  className="
                                    h-10 px-5 rounded-lg
                                    bg-red-700 text-white
                                    hover:bg-red-600
                                    transition-all
                                "
                >
                  Delete
                </Cobutton>
              </div>
            )}
          </div>

          {/* Post Content Card */}
          <div
            className="
                    px-5 py-8
                    sm:px-10 sm:py-10
                    md:px-14
                "
          >
            {/* Post Title */}
            <div
              className="
                        mb-8 pb-6
                        border-b border-gray-200
                    "
            >
              <h1
                className="
                            text-2xl sm:text-3xl md:text-4xl
                            font-extrabold
                            
                            text-gray-900
                            dark:text-white
                         
                        "
              >
                {post.title}
              </h1>
            </div>

            {/* Actual Blog Content */}
            <article
              className="
                        prose prose-lg max-w-none
                        prose-headings:text-gray-900
                        prose-p:text-gray-700
                        prose-p:dark:text-gray-200
                        prose-p:leading-8
                        prose-a:text-cyan-700
                        prose-a:dark:text-gray-200
                        prose-strong:text-gray-900
                        prose-img:rounded-2xl
                        prose-pre:rounded-xl
                        prose-blockquote:border-cyan-700

                    "
            >
              {parse(post.content)}
            </article>
          </div>

          {/* Bottom Footer */}
          <div
            className="
                    px-5 sm:px-10 py-5
                    border-t border-gray-200
                    bg-gray-50
                    dark:bg-zinc-700
                    flex justify-between items-center
                "
          >
            <CommentButton
              onClick={() => setclick(!click)}
              count={AllComments.length}
            />
          </div>
          {click && (
            <div>
              <CommentBoxSection 
              onSubmit={AddComment}
              />
              <CommentsList 
              comments={AllComments}
              onEdit={updateComment}
              onDelete={deleteComment}
              userId={userData?.$id}
              />
            </div>
          )}
        </div>
      </Container>
    </div>
  ) : (
    <h2 className="text-center py-20 h-screen flex justify-center items-center font-bold bg-gray-100 dark:bg-zinc-800 dark:text-white text-gray-500">
      Loading post...
    </h2>
  );
}

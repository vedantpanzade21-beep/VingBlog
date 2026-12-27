
import React, { useEffect } from "react";
import { Container } from "../components/indexs";
import { useNavigate, useParams, Link } from "react-router-dom";
import parse from "html-react-parser";

import {
  ArrowLeft,
  CalendarDays,
  MessageCircle,
  Pencil,
  Trash2,
  Sparkles,
  BookOpen,
  UserRound,
} from "lucide-react";

import {
  addComment,
  setComment,
  removeComment,
  updatetComment,
} from "../slices/commentSlice";

import service from "../appwrite/databasesConfig";
import { useSelector, useDispatch } from "react-redux";

import CommentButton from "../components/CommentButton";
import CommentBoxSection from "../components/CommentBoxSection";
import CommentsList from "../components/CommentsLists";
import HypeButton from "../components/hypeButton";

export default function PostPage() {
  const [click, setclick] = React.useState(false);
  const [post, setpost] = React.useState(null);
  const [hyped, sethyped] = React.useState(false);
  const [loading, setloading] = React.useState(false);
  const [clickC , setclickC] = React.useState(false);
  const [author , setAuthor] = React.useState(null);
  const AllComments = useSelector(
    (state) => state.comment?.comments ?? []
  );

  const dispatch = useDispatch();
  const { slug } = useParams();
  const naviforce = useNavigate();

  const userData = useSelector(
    (state) => state.auth?.userData
  );

  const userId = userData?.$id;

  const isAuthor =
    post && userData
      ? userData.$id === post.userId
      : false;

  // Fetch Post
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

    if (slug) fetchPost();

    return () => {
      cancelled = true;
    };
  }, [slug, naviforce]);

  // Check Hype
  useEffect(() => {
    let active = true;

    const checkHype = async () => {
      if (!userId || !post?.$id) {
        setloading(false);
        return;
      }

      setloading(true);

      try {
        const promise = await service.getUserHypes(userId);

        if (active && promise) {
          const alreadyHype = promise.rows.some(
            (hype) => hype?.postId === post.$id
          );

          sethyped(alreadyHype);
        }
      } catch (error) {
        console.log("Check Hype Error:", error);
      } finally {
        if (active) setloading(false);
      }
    };

    checkHype();

    return () => {
      active = false;
    };
  }, [post?.$id, userId]);

  // Handle Hype
  const handleHype = async () => {
    if (!userId || !post?.$id || hyped || loading) return;

    setloading(true);

    try {
      const res = await service.createHype(userId, post.$id);

      if (res) {
        sethyped(true);
      }
    } catch (error) {
      console.log("Hype Error:", error);
    } finally {
      setloading(false);
    }
  };

  // Fetch Comments
  useEffect(() => {
    if (!post?.$id) return;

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

  // Register View
  useEffect(() => {
    if (!post?.$id || !userId) return;

    const registerView = async () => {
      await service
        .createView(userId, post.$id)
        .catch((error) => {
          console.log(error);
        });
    };

    const timerId = setTimeout(registerView, 3000);

    return () => {
      clearTimeout(timerId);
    };
  }, [userId, post?.$id]);

  // Delete Post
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

  // Add Comment
  const AddComment = async (comment) => {
    try {
      const result = await service.createComment(
        userData.$id,
        post.$id,
        comment
      );

      dispatch(addComment(result));
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Comment
  const deleteComment = async (commentId) => {
    try {
      const result = await service.deleteComment(commentId);

      dispatch(removeComment(result));
    } catch (error) {
      console.log(error);
    }
  };

  // Update Comment
  const updateComment = async (comment) => {
    try {
      const result = await service.updateComment(
        comment.$id,
        comment.comment
      );

      dispatch(updatetComment(result));
    } catch (error) {
      console.log(error);
    }
  };

  // Featured Image
  const imageUrl = post?.featuredImage
    ? service.getPreviewFile({
        fileId: post.featuredImage,
      }).toString()
    : null;

  // Creation Date
  const createdAt = post?.$createdAt
    ? new Date(post.$createdAt).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    : "Date unavailable"; 
    useEffect(() => {
      const fetchAuthor = async () => {
        const data = await service.getUser({userId : post?.userId});
        setAuthor(data);
      }
      fetchAuthor();
    } , [post?.userId])
  if (!post) {
    return (
      <div className="
        min-h-screen flex items-center justify-center
        bg-gray-50 dark:bg-zinc-950
      ">
        <div className="text-center space-y-3">
          <BookOpen
            size={38}
            className="mx-auto text-gray-400"
          />

          <h2 className="
            text-lg font-bold
            text-gray-700 dark:text-gray-200
          ">
            Loading Article...
          </h2>

          <p className="
            text-sm text-gray-500 dark:text-zinc-500
          ">
            Preparing your reading experience.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="
      min-h-screen
      bg-gray-50 dark:bg-zinc-950
      py-6 sm:py-10 lg:py-14
      px-3 sm:px-6
    ">
      <Container>

        <div className="max-w-5xl mx-auto space-y-6">

          {/* Back Navigation */}
          <div className="
            flex flex-wrap items-center justify-between gap-3
          ">
            <Link
              to="/"
              className="
                inline-flex items-center gap-2
                text-sm font-semibold
                text-gray-500 dark:text-zinc-400
                hover:text-black dark:hover:text-white
                transition-colors
              "
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>

            {isAuthor && (
              <div className="
                flex items-center gap-2
              ">
                <Link
                  to={`/edit-post/${post.$id}`}
                  className="
                    inline-flex items-center gap-2
                    rounded-xl border
                    border-gray-200 dark:border-zinc-700
                    bg-white dark:bg-zinc-900
                    px-3 py-2
                    text-xs sm:text-sm font-semibold
                    text-gray-700 dark:text-gray-200
                    hover:bg-gray-100 dark:hover:bg-zinc-800
                    transition-all
                  "
                >
                  <Pencil size={15} />
                  Edit
                </Link>

                <button
                  type="button"
                  onClick={deletepost}
                  className="
                    inline-flex items-center gap-2
                    rounded-xl
                    bg-red-50 dark:bg-red-500/10
                    px-3 py-2
                    text-xs sm:text-sm font-semibold
                    text-red-600 dark:text-red-400
                    hover:bg-red-100 dark:hover:bg-red-500/20
                    transition-all
                  "
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>
            )}
          </div>

          {/* Main Article Card */}
          <section className="
            overflow-hidden
            rounded-2xl sm:rounded-3xl
            border border-gray-200 dark:border-zinc-800
            bg-white dark:bg-zinc-900
            shadow-sm
          ">

            {/* Featured Image */}
            {imageUrl && (
              <div className="
                relative w-full
                aspect-[16/9] sm:aspect-[16/8]
                overflow-hidden
                bg-gray-200 dark:bg-zinc-800
              ">
                <img
                  src={imageUrl}
                  alt={post.title}
                  className="
                    w-full h-full object-cover
                  "
                />

                <div className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/50 via-transparent to-transparent
                " />

                {post.category && (
                  <span className="
                    absolute bottom-4 left-4 sm:bottom-6 sm:left-7
                    rounded-full accent-bg
                    px-4 py-2
                    text-xs font-bold
                    text-white shadow-lg
                  ">
                    {post.category}
                  </span>
                )}
              </div>
            )}

            {/* Article Header */}
            <div className="
              px-5 py-7
              sm:px-9 sm:py-9
              lg:px-14 lg:py-12
              border-b border-gray-100 dark:border-zinc-800
            ">

              {/* Category without image */}
              {!imageUrl && post.category && (
                <span className="
                  inline-block mb-5
                  rounded-full accent-bg
                  px-4 py-1.5
                  text-xs font-bold text-white
                ">
                  {post.category}
                </span>
              )}

              {/* Article Title */}
              <h1 className="
                text-2xl sm:text-3xl lg:text-5xl
                font-extrabold
                leading-tight tracking-tight
                text-gray-900 dark:text-white
                wrap-break-word
              ">
                {post.title}
              </h1>

              {/* Article Metadata */}
              <div className="
                mt-7
                flex flex-wrap items-center
                justify-between gap-4
              ">

                <div className="
                  flex items-center gap-3
                ">
                  <div className="
                    flex h-11 w-11 items-center justify-center
                    rounded-full
                    bg-gray-100 dark:bg-zinc-800
                    text-gray-600 dark:text-zinc-300
                  ">
                    <img
                    src={author?.avatarUrl ? service.getAvatar({fileId : author?.avatarUrl}) : <UserRound
                    size={21}
                    />}
                    sizes={21}
                    />
                  </div>

                  <div>
                    <p className="
                      text-sm font-bold
                      text-gray-800 dark:text-gray-100
                    ">
                      {userData?.$id === post.userId
                        ? userData?.name || "Author"
                        : "Article Author"}
                    </p>

                    <p className="
                      text-xs text-gray-500 dark:text-zinc-500
                    ">
                      Published Article
                    </p>
                  </div>
                </div>

                <div className="
                  flex items-center gap-2
                  text-xs sm:text-sm
                  text-gray-500 dark:text-zinc-400
                ">
                  <CalendarDays size={16} />
                  {createdAt}
                </div>
              </div>
            </div>

            {/* Article Content */}
            <div className="
              px-5 py-8
              sm:px-9 sm:py-10
              lg:px-14 lg:py-14
            ">
          <article className="
    article-content
    prose prose-base sm:prose-lg
    max-w-none break-words
    text-gray-800 dark:text-zinc-200
    dark:prose-invert
">
    {parse(post.content || "")}
</article>

            </div>

            {/* Article Footer */}
            <div className="
              border-t border-gray-200 dark:border-zinc-800
              bg-gray-50 dark:bg-zinc-900/80
              px-5 py-5
              sm:px-9 lg:px-14
            ">

              <div className="
                flex flex-wrap items-center
                justify-between gap-4
              ">
                <div>
                  <p className="
                    text-sm font-bold
                    text-gray-800 dark:text-white
                  ">
                    Enjoyed this article?
                  </p>

                  <p className="
                    mt-1 text-xs
                    text-gray-500 dark:text-zinc-400
                  ">
                    Join the discussion below.
                  </p>
                </div>

                <CommentButton
                  onClick={() => setclick(!click)}
                  count={AllComments.length}
                />
              </div>
            </div>

          </section>

          {/* Hype Section */}
          {!loading && !hyped && (
            <section className="
              overflow-hidden rounded-2xl
              border border-orange-200 dark:border-orange-500/20
              bg-gradient-to-r
              from-orange-50 to-amber-50
              dark:from-orange-500/10 dark:to-zinc-900
              p-5 sm:p-7
            ">
              <div className="
                flex flex-wrap items-center
                justify-between gap-4
              ">
                <div className="flex items-center gap-3">
                  <div className="
                    flex h-11 w-11 shrink-0 items-center justify-center
                    rounded-xl bg-orange-100 dark:bg-orange-500/20
                    text-orange-600 dark:text-orange-400
                  ">
                    <Sparkles size={22} />
                  </div>

                  <div>
                    <h3 className="
                      text-sm sm:text-base font-bold
                      text-gray-900 dark:text-white
                    ">
                      Give this post a Hype!
                    </h3>

                    <p className="
                      text-xs text-gray-500 dark:text-zinc-400
                    ">
                      Show appreciation for the creator.
                    </p>
                  </div>
                </div>

                <HypeButton handlehype={handleHype} />
              </div>
            </section>
          )}

          {click && (
          <section
            id="comments"
            className="
              overflow-hidden
              rounded-2xl sm:rounded-3xl
              border border-gray-200 dark:border-zinc-800
              bg-white dark:bg-zinc-900
              shadow-sm
            "
          >

            {/* Comments Header */}
            <div className="
              flex items-center justify-between
              gap-3
              border-b border-gray-100 dark:border-zinc-800
              px-5 py-5
              sm:px-8 sm:py-6
            ">
              <div className="flex items-center gap-3">
                <div className="
                  flex h-10 w-10 items-center justify-center
                  rounded-xl
                  bg-gray-100 dark:bg-zinc-800
                  text-gray-700 dark:text-zinc-200
                ">
                  <MessageCircle size={20} />
                </div>

                <div>
                  <h2 className="
                    text-lg sm:text-xl font-bold
                    text-gray-900 dark:text-white
                  ">
                    Discussion
                  </h2>

                  <p className="
                    text-xs text-gray-500 dark:text-zinc-400
                  ">
                    {AllComments.length} Comments
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setclickC(!clickC)}
                className="
                  rounded-xl border
                  border-gray-200 dark:border-zinc-700
                  px-3 py-2
                  text-xs font-semibold
                  text-gray-600 dark:text-zinc-300
                  hover:bg-gray-100 dark:hover:bg-zinc-800
                  transition-all
                "
              >
                {clickC ? "Close" : "Join Discussion"}
              </button>
            </div>

            {/* Comment Form */}
            {clickC && (
              <div className="
                border-b border-gray-100 dark:border-zinc-800
                bg-gray-50/70 dark:bg-zinc-800/30
                p-4 sm:p-7
              ">
                <div className="
                  mb-4 flex items-center gap-2
                ">
                  <MessageCircle
                    size={17}
                    className="text-gray-500 dark:text-zinc-400"
                  />

                  <h3 className="
                    text-sm font-bold
                    text-gray-800 dark:text-white
                  ">
                    Write your comment
                  </h3>
                </div>

                <CommentBoxSection
                  onSubmit={AddComment}
                />
              </div>
            )}

            {/* Comments List */}
            <div className="
              p-4 sm:p-7
            ">
              {AllComments.length > 0 ? (
                <CommentsList
                  comments={AllComments}
                  onEdit={updateComment}
                  onDelete={deleteComment}
                  userId={userData?.$id}
                />
              ) : (
                <div className="
                  flex flex-col items-center
                  justify-center
                  py-10 sm:py-14
                  text-center
                ">
                  <div className="
                    mb-4 flex h-14 w-14 items-center justify-center
                    rounded-2xl
                    bg-gray-100 dark:bg-zinc-800
                    text-gray-400 dark:text-zinc-500
                  ">
                    <MessageCircle size={26} />
                  </div>

                  <h3 className="
                    text-base font-bold
                    text-gray-800 dark:text-white
                  ">
                    No comments yet
                  </h3>

                  <p className="
                    mt-2 max-w-xs text-sm
                    text-gray-500 dark:text-zinc-400
                  ">
                    Start the conversation and share your thoughts.
                  </p>
                </div>
              )}
            </div>

          </section>
              )}
        </div>
      </Container>
    </main>
  );
}

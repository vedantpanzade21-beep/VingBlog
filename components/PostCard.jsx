import service from "../appwrite/databasesConfig";
import { Link } from "react-router-dom";
import React, { useEffect } from "react";
import parse from "html-react-parser";
import { Heart , Check , Copy  , ChartNoAxesCombined} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getuserLike, deleteLike, getLikes } from "../slices/likeSlice";
import ShareButton from "./ShareButton";
import BookMarkButton from "./BookMarkButton";
import { addBookMark, removeBookMark } from "../slices/bookMarkSlice";
function PostCard({ post }) {
  const [author, setauthor] = React.useState(null);
  const [copied, setcopied] = React.useState(false);
  const [Views, setViews] = React.useState(0);
  const dispatch = useDispatch();
  const bookMarks = useSelector((state) => state.bookmark?.bookmarks || []);
  const postLike = useSelector(
    (state) =>
      state.like.posts[post.$id] || {
        likes: 0,
        userLike: false,
        likeId: null,
      },
  );
  useEffect(() => {
    const getViews = async () => {
        if(!post?.$id) return;
    try {
     const views = await service.getPostViews(post.$id);
        setViews(views.rows.length)
     }
     catch (error) {
        console.log(error);
        
    }
}
getViews();
  } ,[post?.$id]) 
  const { likes, userLike, likeId } = postLike;
  const userId = useSelector((state) => state.auth?.userData?.$id);
  const isbookM = bookMarks.some((bookm) => bookm.postId === post.$id);
  const handleBookMark = async (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!userId) return;
    try {
      if (isbookM) {
        const bookmark = bookMarks.find((bm) => bm.postId === post.$id);
        if (!bookmark) return;
        await service.deleteBookMark(bookmark.$id);
        dispatch(removeBookMark(bookmark.$id));
      } else {
        const bookmark = await service.createBookMark({
          data: {
            userId: userId,
            postId: post.$id,
          },
        });
        dispatch(addBookMark(bookmark));
      }
    } catch (error) {
      console.log("BookMark Error", error);
    }
  };
  const copyHandle = async () => {
        try {
            const contentText = new DOMParser().parseFromString(post.content , 'text/html').body.textContent;
            await navigator.clipboard.writeText(contentText);
            setcopied(true);
            setTimeout(() => setcopied(false) , 2000);
        } catch (error) {
            console.log("Copied Failed" , error);
            
        }
  }
  const handleShare = async () => {
    const url = `${window.location.origin}/post/${post?.slug}`;

    if (navigator.share) {
      await navigator.share({
        title: post.title,
        url: url,
      });
    } else {
      await navigator.clipboard.writeText(url);
      alert("Link Copied");
    }
  };
  useEffect(() => {
    if (!userId) return;
    service
      .getUserLike(userId, post.$id)
      .then((data) => {
        dispatch(
          getuserLike({
            postId: post.$id,
            like: data.rows[0] || null,
          }),
        );
      })
      .catch((error) => {
        console.log(error);
      });
    service
      .getLikes(post.$id)
      .then((data) => {
        dispatch(
          getLikes({
            postId: post.$id,
            likes: data.total,
          }),
        );
      })
      .catch((error) => {
        console.log(error);
      });
  }, [post.$id, userId, dispatch]);
  const LikeHandler = async (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!userId) return;
    try {
      if (userLike) {
        await service.removeLike(likeId);
        dispatch(
          deleteLike({
            postId: post.$id,
          }),
        );
      } else {
        const data = await service.createLike(userId, post.$id);
        dispatch(
          getuserLike({
            postId: post.$id,
            like: data,
          }),
        );
      }
      const result = await service.getLikes(post.$id);
      dispatch(
        getLikes({
          postId: post.$id,
          likes: result.total,
        }),
      );
    } catch (error) {
      console.log(error);
    }
  };
  const imageUrl = post.featuredImage
    ? service
        .getPreviewFile({
          fileId: post.featuredImage,
        })
        .toString()
    : null;

  // Format creation date
  const createdAt = post.$createdAt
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
    service
      .getUser({ userId: post.userId })
      .then((data) => {
        setauthor(data);
      })
      .catch((error) => {
        console.error("Author fetch error:", error);
      });
  }, [post.userId]);

  return (
    <Link to={`/post/${post.$id}`} className="block h-full">
      <div
        className="
                h-full flex flex-col
                bg-white dark:bg-zinc-900
                rounded-2xl overflow-hidden
                border border-gray-200 dark:border-zinc-800
                shadow-sm hover:shadow-xl
                transition-all duration-300
            "
      >
        {/* Featured Image */}
        <div
          className="
                    relative w-full h-48
                    overflow-hidden bg-gray-200 dark:bg-zinc-800
                "
        >
          {imageUrl && (
            <img
              src={imageUrl}
              alt={`${post.title} image`}
              className="
                                w-full h-full object-cover
                                hover:scale-105
                                transition-transform duration-300
                            "
            />
          )}

          {/* Category Badge */}
          {post.category && (
            <div
              className="
                            absolute top-3 left-3
                            rounded-full
                            accent-bg
                            px-3 py-1.5
                            text-xs font-semibold
                            text-white shadow-md
                        "
            >
              {post.category}
            </div>
          )}
        </div>

        {/* Post Details */}
        <div className="p-5 flex-1 flex flex-col">
          <h2
            className="
                        font-bold text-xl
                        text-gray-800 dark:text-white
                        mb-3 line-clamp-2
                    "
          >
            {post.title}
          </h2>

          <div
            className="
                        text-sm text-gray-600 dark:text-gray-300
                        leading-relaxed line-clamp-3
                    "
          >
            {parse(post.content || "")}
          </div>

          {/* Author and Date */}
          <div
            className="
                        mt-auto pt-4
                        border-t border-gray-200 dark:border-zinc-700
                        flex flex-col gap-2
                    "
          >
            <h3
              className="
                            text-sm font-semibold
                            text-gray-600 dark:text-gray-200
                        "
            >
              By {author?.username || "Unknown"}
            </h3>

            <p
              className="
                            text-xs
                            text-gray-500 dark:text-gray-400
                        "
            >
              {createdAt}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={LikeHandler}
                className="
            flex items-center gap-2
            text-gray-500 dark:text-gray-400
            hover:text-red-500
            transition-colors duration-200
        "
              >
                <Heart
                  size={20}
                  fill={userLike ? "currentColor" : "none"}
                  className={userLike ? "text-red-500" : ""}
                />

                <span className="text-sm font-medium">{likes}</span>
              </button>
              <ShareButton onClick={(e) => {
                e.stopPropagation(),
                e.preventDefault(),
                handleShare();
              }} />
              <BookMarkButton
                onToogle={handleBookMark}
                isBookMarked={isbookM}
              />
             
<button
    onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        copyHandle();
    }}
    className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-all duration-200
        ${copied
            ? "border-green-500/30 bg-green-500/10 text-green-600"
            : "border-gray-300 bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50 active:scale-95 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
        }`}
>
    {copied
        ? <Check size={16} />
        : <Copy size={16} />
    }

    {copied ? "Copied!" : "Copy Content"}
</button>
<span className="flex items-center
gap-2 text-gray-500 dark:text-gray-300"
title="Views"
>
    <ChartNoAxesCombined size={23} />
    {Views}
</span>

            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;

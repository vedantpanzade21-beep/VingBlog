
import service from "../services/appwrite/databasesConfig";
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  Heart,
  Check,
  Copy,
  ChartNoAxesCombined,
  Flame,
  CalendarDays,
  MessageCircleDashed,
  UserExclamationPoint,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import {
  getuserLike,
  deleteLike,
  getLikes,
} from "../slices/likeSlice";

import ShareButton from "./ShareButton";
import BookMarkButton from "./BookMarkButton";
import {
  addBookMark,
  removeBookMark,
} from "../slices/bookMarkSlice";

function rowCount(result) {
  return result?.total ?? result?.rows?.length ?? 0;
}

function textExcerpt(html) {
  const text = new DOMParser()
    .parseFromString(html || "", "text/html")
    .body.textContent || "";

  return text.replace(/\s+/g, " ").trim();
}

function PostCard({ post }) {
  const [hypes, setHypes] = useState(0);
  const [author, setAuthor] = useState(null);
  const [copied, setCopied] = useState(false);
  const [Views, setViews] = useState(0);
  const [comment, setComment] = useState(0);
  const dispatch = useDispatch();

  const bookMarks = useSelector(
    (state) => state.bookmark?.bookmarks || []
  );

  const postLike = useSelector(
    (state) =>
      state.like?.posts?.[post?.$id] || {
        likes: 0,
        userLike: false,
        likeId: null,
      }
  );

  const { likes, userLike, likeId } = postLike;

  const userId = useSelector(
    (state) => state.auth?.userData?.$id
  );
  const isbookM = bookMarks.some(
    (bookm) => bookm.postId === post?.$id
  );

  const excerpt = useMemo(
    () => textExcerpt(post?.content),
    [post?.content]
  );

  useEffect(() => {
    if (!post?.$id) return;

    let active = true;

    service
      .getComments(post.$id)
      .then((pcom) => {
        if (active) setComment(rowCount(pcom));
      })
      .catch((error) => console.error("Comment count error:", error));

    return () => {
      active = false;
    };
  }, [post?.$id]);

  // Fetch Views
  useEffect(() => {
    const getViews = async () => {
      if (!post?.$id) return;

      try {
        const views = await service.getPostViews(post.$id);
        setViews(rowCount(views));
      } catch (error) {
        console.log(error);
      }
    };

    getViews();
  }, [post?.$id]);

  // Fetch Hypes
  useEffect(() => {
    const getHypeall = async () => {
      if (!post?.$id) return;

      try {
        const allhype = await service.getHypes(post.$id);
        setHypes(rowCount(allhype));
      } catch (error) {
        console.log(error);
      }
    };

    getHypeall();
  }, [post?.$id]);

  // Fetch Author
  useEffect(() => {
    if (!post?.userId) return;

    let active = true;

    service
      .getUser({ userId: post.userId })
      .then((data) => {
        if (active) setAuthor(data);
      })
      .catch((error) => {
        console.error("Author fetch error:", error);
      });

    return () => {
      active = false;
    };
  }, [post?.userId]);

  // Fetch Likes
  useEffect(() => {
    if (!post?.$id) return;

    let active = true;

    service
      .getLikes(post.$id)
      .then((data) => {
        if (!active) return;

        dispatch(
          getLikes({
            postId: post.$id,
            likes: rowCount(data),
          })
        );
      })
      .catch((error) => console.log(error));

    if (userId) {
      service
        .getUserLike(userId, post.$id)
        .then((data) => {
          if (!active) return;

          dispatch(
            getuserLike({
              postId: post.$id,
              like: data?.rows?.[0] || null,
            })
          );
        })
        .catch((error) => console.log(error));
    }

    return () => {
      active = false;
    };
  }, [post?.$id, userId, dispatch]);

  // Bookmark Handler
  const handleBookMark = async (e) => {
    e.stopPropagation();
    e.preventDefault();

    if (!userId) return;

    try {
      if (isbookM) {
        const bookmark = bookMarks.find(
          (bm) => bm.postId === post.$id
        );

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

  // Like Handler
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
          })
        );
      } else {
        const data = await service.createLike(
          userId,
          post.$id
        );

        dispatch(
          getuserLike({
            postId: post.$id,
            like: data,
          })
        );
      }

      const result = await service.getLikes(post.$id);

      dispatch(
        getLikes({
          postId: post.$id,
          likes: rowCount(result),
        })
      );
    } catch (error) {
      console.log(error);
    }
  };

  // Copy Content
  const copyHandle = async () => {
    try {
      const contentText = new DOMParser()
        .parseFromString(post.content || "", "text/html")
        .body.textContent;

      await navigator.clipboard.writeText(contentText);

      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.log("Copied Failed", error);
    }
  };

  // Share Post
  const handleShare = async () => {
    const url = `${window.location.origin}/post/${post.$id}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: post.title,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Link Copied");
      }
    } catch (error) {
      if (error?.name !== "AbortError") {
        console.log("Share failed", error);
      }
    }
  };

  // Featured Image
  const imageUrl = post.featuredImage
    ? service
        .getPreviewFile({
          fileId: post.featuredImage,
        })
        .toString()
    : null;

  // Creation Date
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

  const avatarUrl = author?.avatarUrl
    ? String(service.getAvatar({ fileId: author.avatarUrl }))
    : null;

  if (!post?.$id) return null;

  return (
    <article
      className="
        group relative flex h-full min-w-0 flex-col
        overflow-hidden rounded-2xl sm:rounded-3xl
        border border-gray-200 dark:border-zinc-800
        bg-white dark:bg-zinc-900
        shadow-sm
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:border-gray-300 dark:hover:border-zinc-700
        hover:shadow-xl hover:shadow-gray-200/50
        dark:hover:shadow-black/30
      "
    >
      {/* Full Card Navigation */}
      <Link
        to={`/post/${post.$id}`}
        aria-label={`Read ${post.title}`}
        className="absolute inset-0 z-0 rounded-2xl sm:rounded-3xl"
      />

      {/* Featured Image */}
      <div
        className="
          relative aspect-[16/9] w-full shrink-0
          overflow-hidden bg-gray-100 dark:bg-zinc-800
          sm:aspect-[16/8]
        "
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`${post.title} image`}
            loading="lazy"
            className="
              h-full w-full object-cover
              transition-transform duration-700 ease-out
              group-hover:scale-105
            "
          />
        ) : (
          <div className="
            flex h-full w-full items-center justify-center
            text-sm font-medium text-gray-400
            dark:text-zinc-500
          ">
            No Featured Image
          </div>
        )}

        {/* Image Overlay */}
        <div className="
          pointer-events-none absolute inset-0
          bg-gradient-to-t from-black/50 via-transparent to-black/10
          opacity-70 transition-opacity duration-300
          group-hover:opacity-100
        " />

        {/* Category */}
        {post.category && (
          <span className="
            pointer-events-none absolute left-3 top-3
            sm:left-5 sm:top-5
            rounded-full accent-bg
            px-3 py-1.5
            text-[11px] sm:text-xs font-bold
            tracking-wide text-white
            shadow-lg backdrop-blur-md
            max-w-[75%] truncate
          ">
            {post.category}
          </span>
        )}
      </div>

      {/* Post Content */}
      <div className="
        pointer-events-none relative z-[1]
        flex flex-1 flex-col
        p-4 sm:p-5 lg:p-6
      ">

        {/* Title */}
        <h2 className="
          mb-3
          text-lg sm:text-xl lg:text-[22px]
          font-bold leading-snug tracking-tight
          text-gray-900 dark:text-white
          line-clamp-2
          transition-colors duration-200
          group-hover:text-[var(--accent-color)]
          break-words
        ">
          {post.title}
        </h2>

        {/* Description */}
        <div className="
          mb-5
          min-w-0
          text-sm leading-7
          text-gray-600 dark:text-zinc-400
          line-clamp-3
          wrap-break-word
          [&_img]:hidden
          [&_a]:text-[var(--accent-color)]
          [&_a]:underline
          [&_pre]:overflow-hidden
        ">
          {excerpt || "No preview available"}
        </div>

        {/* Author and Date */}
        <div className="
          mt-auto
          flex flex-wrap items-center justify-between
          gap-3
          border-t border-gray-100 dark:border-zinc-800
          py-4
        ">

          {/* Author */}
          <div className="
            flex min-w-0 items-center gap-2.5
          ">
            <div className="
              flex h-9 w-9 shrink-0 items-center justify-center
              rounded-full
              bg-gray-100 dark:bg-zinc-800
              text-gray-600 dark:text-zinc-300
            ">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={author?.name ? `${author.name} avatar` : "Author avatar"}
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <UserExclamationPoint size={21} />
              )}
            </div>

            <div className="min-w-0">
              <p className="
                truncate text-sm font-semibold
                text-gray-800 dark:text-zinc-200
              ">
                {author?.name || "Unknown"}
              </p>

              <p className="
                text-[11px] text-gray-500 dark:text-zinc-500
              ">
                Author
              </p>
            </div>
          </div>

          {/* Date */}
          <div className="
            flex min-w-0 items-center gap-1.5
            text-[11px] sm:text-xs
            text-gray-500 dark:text-zinc-400
          ">
            <CalendarDays size={14} className="shrink-0" />
            <span className="truncate">{createdAt}</span>
          </div>
        </div>

        {/* Engagement Section */}
        <div className="
          pointer-events-auto
          relative z-10
          flex flex-wrap items-center
          gap-2
          border-t border-gray-100 dark:border-zinc-800
          pt-4
        ">

          {/* Like */}
          <button
            type="button"
            onClick={LikeHandler}
            aria-label={userLike ? "Unlike post" : "Like post"}
            className={`
              inline-flex min-h-10 items-center justify-center
              gap-1.5 rounded-xl px-3
              text-sm font-semibold
              transition-all duration-200
              active:scale-95
              ${
                userLike
                  ? "bg-red-50 text-red-500 dark:bg-red-500/10"
                  : "bg-gray-50 text-gray-600 hover:bg-red-50 hover:text-red-500 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-red-500/10 dark:hover:text-red-400"
              }
            `}
          >
            <Heart
              size={17}
              fill={userLike ? "currentColor" : "none"}
            />
            <span>{likes}</span>
          </button>

          {/* Share */}
          <ShareButton
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              handleShare();
            }}
          />

          {/* Bookmark */}
          <BookMarkButton
            onToogle={handleBookMark}
            isBookMarked={isbookM}
          />

          {/* Copy Content */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              copyHandle();
            }}
            className={`
              inline-flex min-h-10 items-center
              justify-center gap-2
              rounded-xl border px-3
              text-xs sm:text-sm font-semibold
              transition-all duration-200
              active:scale-95
              ${
                copied
                  ? "border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:bg-gray-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }
            `}
          >
            {copied ? (
              <Check size={16} />
            ) : (
              <Copy size={16} />
            )}

            <span className="hidden sm:inline">
              {copied ? "Copied!" : "Copy Content"}
            </span>
          </button>

          {/* Views */}
          <span
            title="Views"
            className="
              ml-auto inline-flex min-h-10
              items-center justify-center gap-1.5
              rounded-xl bg-gray-50 px-2.5
              text-xs font-semibold
              text-gray-500 dark:bg-zinc-800 dark:text-zinc-300
            "
          >
            <ChartNoAxesCombined size={17} />
            {Views}
          </span>

          {/* Hypes */}
          <span
            title="Hypes"
            className="
              inline-flex min-h-10
              items-center justify-center gap-1.5
              rounded-xl bg-orange-50 px-2.5
              text-xs font-semibold
              text-orange-600
              dark:bg-orange-500/10 dark:text-orange-400
            "
          >
            <Flame size={17} />
            {hypes}
          </span>
           <span
            title="comments"
            className="
              inline-flex min-h-10
              items-center justify-center gap-1.5
              rounded-xl bg-gray-50 px-2.5
              text-xs font-semibold
              text-gray-500 dark:bg-zinc-800 dark:text-zinc-300
            "
          >
            <MessageCircleDashed
            size={18}
            className="text-black dark:text-white"
            />
            {comment}
          </span>
        </div>
      </div>
    </article>
  );
}

export default PostCard;


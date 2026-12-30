
import React from 'react';
import {
    SelectA,
    EditorTextRTE,
    Inputbox,
    Cobutton
} from '../indexs';

import { useForm } from 'react-hook-form';
import service from '../../services/appwrite/databasesConfig';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { UserCircle } from 'lucide-react';

export default function PostRT({ post }) {

    const naviforce = useNavigate();

    const userData = useSelector(
        (state) => state.auth?.userData
    );

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        getValues,
        control
    } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.slug || "",
            content: post?.content || "",
            status: post?.status || "active",
            category: post?.category || "AI & Technology"
        },
    });

    const options = [
        "AI & Technology",
        "Programming",
        "Educational",
        "News & Updates",
        "Gaming",
        "Science",
        "Business",
        "General & Lifestyle",
        "Others"
    ];

    if (!userData?.$id) {
        return (
            <div className="
                flex min-h-screen flex-col
                items-center justify-center gap-3
                bg-gray-100 dark:bg-zinc-950
            ">
                <UserCircle
                    size={50}
                    className="text-gray-500 dark:text-gray-400"
                />

                <p className="
                    text-xl font-bold
                    text-red-500
                ">
                    Please login first.
                </p>
            </div>
        );
    }

    const clicksubhand = async (data) => {
        try {
            let fileId = post?.featuredImage || null;

            if (data.image?.[0]) {
                const uploadedFile = await service.createFile({
                    file: data.image[0]
                });

                fileId = uploadedFile.$id;
            }

            const postData = {
                title: data.title,
                slug: data.slug,
                content: data.content,
                status: data.status,
                category: data.category,
                featuredImage: fileId
            };

            let DBPost;

            if (post) {
                DBPost = await service.updatePost({
                    rowId: post.$id,
                    ...postData
                });

                if (data.image?.[0] && post.featuredImage) {
                    await service.deleteFile({
                        fileId: post.featuredImage
                    });
                }

            } else {
                DBPost = await service.createPost({
                    ...postData,
                    userId: userData?.$id,
                    username:userData?.name
                });
            }

            if (DBPost) {
                naviforce(`/post/${DBPost.$id}`);
            }

        } catch (error) {
            console.error("Post submission error:", error);
        }
    };

    const slugTransform = React.useCallback((value) => {
        if (typeof value !== 'string') return '';

        return value
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, '');

    }, []);

    React.useEffect(() => {
        const subscribtion = watch((value, { name }) => {

            if (name === 'title') {
                setValue(
                    'slug',
                    slugTransform(value.title),
                    { shouldValidate: true }
                );
            }
        });

        return () => {
            subscribtion.unsubscribe();
        };

    }, [slugTransform, setValue, watch]);

    const fieldStyle = `
        w-full
        rounded-xl
        border border-gray-300 dark:border-zinc-700
        bg-gray-50 dark:bg-zinc-800
        px-4 py-3
        text-sm font-medium
        text-gray-800 dark:text-gray-100
        placeholder:text-gray-500 dark:placeholder:text-gray-500
        outline-none
        transition-all duration-200
        hover:border-[var(--accent-color)]
        focus:border-[var(--accent-color)]
        focus:ring-2
        focus:ring-[var(--accent-color)]/20
    `;

    return (

        <form
            onSubmit={handleSubmit(clicksubhand)}
            className="
                w-full max-w-4xl
                mx-auto
                p-4 sm:p-6
                bg-gray-100 dark:bg-zinc-950
            "
        >

            <div className="
                w-full
                space-y-6
                rounded-2xl
                border border-gray-200 dark:border-zinc-800
                bg-white dark:bg-zinc-900
                p-5 sm:p-8
                shadow-sm
            ">

                {/* Title */}

                <Inputbox
                    label="Title"
                    placeholder="Enter your post title..."
                    className={fieldStyle}
                    {...register('title', {
                        required: true
                    })}
                />

                {/* Slug */}

                <Inputbox
                    label="Slug"
                    placeholder="Your-post-slug"
                    className={fieldStyle}
                    {...register('slug', {
                        required: true
                    })}
                    onInput={(e) => {
                        setValue(
                            'slug',
                            slugTransform(e.target.value),
                            { shouldValidate: true }
                        );
                    }}
                />

                {/* Content */}

                <div className="
                    w-full space-y-2
                    text-gray-800 dark:text-gray-100
                ">
                    <EditorTextRTE
                        control={control}
                        label="Content"
                        name="content"
                        defaultValue={getValues('content')}
                    />
                </div>

                {/* Featured Image */}

                <div className="w-full space-y-3">

                    <Inputbox
                        label="Featured Image"
                        type="file"
                        accept="image/png,image/jpeg,image/gif"
                        className="
                            w-full
                            text-sm text-gray-700 dark:text-gray-200
                            file:mr-4
                            file:rounded-lg
                            file:border-0
                            file:bg-[var(--accent-color)]
                            file:px-4 file:py-2
                            file:font-semibold
                            file:text-white
                            hover:file:opacity-80
                            transition-all
                        "
                        {...register('image', {
                            required: !post
                        })}
                    />

                    {post && (
                        <div className="
                            overflow-hidden
                            rounded-xl
                            border border-gray-200 dark:border-zinc-700
                            bg-gray-50 dark:bg-zinc-800
                        ">
                            <img
                                className="
                                    w-full
                                    max-h-72
                                    object-cover
                                "
                                src={service.getPreviewFile({
                                    fileId: post.featuredImage
                                })}
                                alt={post.title}
                            />
                        </div>
                    )}

                </div>

                {/* Category and Status */}

             
{/* Category and Status */}

<div className="
    grid grid-cols-1 sm:grid-cols-2
    gap-5
">

    <SelectA
        options={options}
        label="Category"
        className="h-12"
        {...register('category', {
            required: true
        })}
    />

    <SelectA
        options={["active", "unactive"]}
        label="Post Status"
        className="h-12"
        {...register('status', {
            required: true
        })}
    />

</div>


                {/* Submit */}

                <div className="
                    border-t border-gray-200 dark:border-zinc-800
                    pt-5
                ">
                    <Cobutton
                        bgColor={undefined}
                        type="submit"
                        className="
                            w-full
                            accent-bg
                            hover:accent-bg-90
                            rounded-xl
                            px-5 py-3.5
                            text-sm font-bold
                            text-white
                            shadow-sm
                            transition-all duration-200
                            hover:scale-[1.01]
                            active:scale-[0.98]
                        "
                    >
                        {post ? "Update Post" : "Publish Post"}
                    </Cobutton>
                </div>

            </div>

        </form>
    );
}

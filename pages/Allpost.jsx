import React from 'react';
import {Container, PostCard} from '../components/indexs'
import service from '../services/appwrite/databasesConfig';
import Pagination from '../components/Pagination/Pagination';

export default function Allpost() {
    const [posts , setposts] = React.useState([]);
    const [currentPage, setCurrentPage] = React.useState(1);
    const [totalpage, settotalpage] = React.useState(0);
    let limit = 2;
    React.useEffect(() => {
        service.getPosts({
            limit : limit,
            page : currentPage
        }).then((postss) => {
            if(postss){
                setposts(postss.rows);
                settotalpage(Math.ceil(postss.total / limit))
            }
        })
    } , [currentPage])

return (
    <div className="min-h-screen w-full bg-gray-100 dark:bg-zinc-900   py-10 px-4 sm:px-6">
        <Container>

            {/* Posts Heading */}
            <div className="max-w-7xl mx-auto mb-10">
                <h1 className="
                    text-3xl sm:text-4xl
                    font-extrabold
                    text-gray-600 dark:text-white
                    tracking-tight
                ">
                    Explore Posts
                </h1>

                <p className="text-gray-400 dark:text-zinc-200 mt-2">
                  Discover Idea that make Connection
                </p>
            </div>

            <div className="
                max-w-7xl mx-auto
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-3
                gap-4 sm:gap-6
                items-stretch
            ">

                {posts.map((post) => (
                    <div
                        key={post.$id}
                        className="
                            min-w-0
                            h-full
                            bg-white
                            dark:bg-zinc-800
                            rounded-lg
                            
                            overflow-hidden
                            border border-gray-200
                            dark:border-gray-800
                            shadow-sm
                            transition-all duration-300
                            hover:-translate-y-1
                            hover:shadow-xl
                            hover:accent-border
                        "
                    >
                        <PostCard post={post} />
                    </div>
                ))}

            </div>

            {/* Empty State */}
            {posts.length === 0 && (
                <div className="
                    max-w-xl mx-auto
                    text-center
                    py-16 px-6
                    bg-white
                    dark:bg-zinc-800
                    rounded-2xl
                    border border-gray-200
                ">
                    <h2 className="text-xl font-bold text-gray-700 dark:text-white">
                        No Posts Available
                    </h2>

                    <p className="text-gray-500 dark:text-gray-100 mt-2">
                        All Post Will Appear Here
                    </p>
                </div>
            )}
            <div>
                <Pagination 
                onPageChange={setCurrentPage}
                totalPages={totalpage}
                currentPage={currentPage}
                />
            </div>
        </Container>
    </div>
);
}
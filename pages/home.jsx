
import React from 'react';
import service from '../appwrite/databasesConfig';
import { PostCard, Container } from '../components/indexs';
import { AlertTriangle, WifiOff } from 'lucide-react';
import { useSelector } from 'react-redux';
import HomeHeader from '../components/HomeHeader';
import Searchposts from '../components/Searchposts';
import MenuBox from '../components/Addjustmentbox/MenuBox';
import { useCategory } from '../hooks/useCategory';
export default function Home() {
    const [posts, setposts] = React.useState([]);
    const [loading, setloading] = React.useState(true);
    const [isNetwork, setisNetwork] = React.useState(false);
    const [isOpen, setisOpen] = React.useState(false);
    const {CategoryResult} = useCategory()
    const isSearching = useSelector(
        (state) => state.search?.isSearching
    );

    const authstatus = useSelector(
        (state) => state.auth?.status
    );

    React.useEffect(() => {

        const getAllPosts = async () => {
            try {
                setisNetwork(false);

                const post = await service.getPosts();

                setposts(post?.rows || []);

            } catch (error) {
                console.error("Home Posts Error:", error);
                setisNetwork(true);

            } finally {
                setloading(false);
            }
        };

        getAllPosts();

    }, []);

    // LOADING
    if (loading) {
        return (
            <Container>
                <div className="flex h-screen dark:bg-gray-800 bg-gray-200  justify-center items-center">
                    <h2 className="text-xl dark:text-gray-200 text-gray-800 font-bold">
                        Loading Posts...
                    </h2>
                </div>
            </Container>
        );
    }
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-black">
            <HomeHeader 
            onToggle={() => setisOpen(!isOpen)}
            isOpen={isOpen}
            />
            {isOpen && (
                <MenuBox />
            )}
            <Container>

                {/* NOT LOGGED IN */}
                {!authstatus ? (
                    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-4 text-center sm:flex-row">
                        <AlertTriangle
                            size={48}
                            className="shrink-0 text-yellow-500"
                        />
                        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 sm:text-xl">
                            Login to See and Create Posts
                        </h2>
                    </div>

                // NETWORK ERROR
                ) : isNetwork ? (
                    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-4 text-center sm:flex-row">
                        <WifiOff
                            size={48}
                            className="shrink-0 text-red-500"
                        />
                        <h2 className="text-lg font-bold sm:text-xl">
                            Network Error. Please try again.
                        </h2>
                    </div>

                // SEARCH RESULTS
                ) : isSearching ? (
                    <Searchposts />

                // NO POSTS
                ) : CategoryResult.length === 0 ? (
                    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-4 text-center sm:flex-row">
                        <AlertTriangle
                            size={48}
                            className="shrink-0 text-yellow-500"
                        />
                        <h2 className="text-lg font-bold text-black dark:text-white sm:text-xl">
                            No Posts Available
                        </h2>
                    </div>

                // POSTS FEED
                ) : (
                    <div className="mx-auto w-full max-w-2xl border-x border-gray-200 dark:border-zinc-800">

                        {CategoryResult.map((post) => (
                            <div
                                key={post.$id}
                                className="
                                    bg-white dark:bg-black
                                    border-b border-gray-200 dark:border-zinc-800
                                    px-3 py-4 sm:px-5
                                    hover:bg-gray-50 dark:hover:bg-zinc-950
                                    transition-colors duration-200
                                "
                            >
                                <PostCard post={post} />
                            </div>
                        ))}

                    </div>
                )}

            </Container>
        </div>
    );
}

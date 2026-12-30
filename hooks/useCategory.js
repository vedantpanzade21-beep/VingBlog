
import React from 'react';
import service from '../services/appwrite/databasesConfig';
import { useSelector } from 'react-redux';

export const useCategory = () => {

    const selectedCategory = useSelector(
        (state) => state.category?.selectedCategory
    );

    const [Posts, setPosts] = React.useState([]);

    React.useEffect(() => {
        const getPosts = async () => {
            const post = await service.getPosts();

            if (post) {
                setPosts(post.rows);
            }
        };

        getPosts();
    }, []);

    const CategoryResult = React.useMemo(() => {

        if (selectedCategory === "All") return Posts;

        return Posts.filter(
            (post) => post.category === selectedCategory
        );

    }, [Posts, selectedCategory]);

    return { CategoryResult };
};

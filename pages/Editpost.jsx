import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import service from '../services/appwrite/databasesConfig';
import {PostRT , Container} from '../components/indexs';


export default function Editpost() {

    const [post, setpost] = React.useState(null);
    const [loading, setloading] = React.useState(true);

    const { slug } = useParams();
    const navigate = useNavigate();

    React.useEffect(() => {

        service.getPost({ rowId: slug })
            .then((result) => {
                setpost(result);
            })
            .catch((error) => {
                console.error(error);
                navigate('/');
            })
            .finally(() => setloading(false));

    }, [slug, navigate]);

    if (loading) return <p>Loading...</p>;

    if (!post) return <p>Post not found.</p>;

    return (
        <Container>
            <PostRT post={post}/>
        </Container>
    );
}

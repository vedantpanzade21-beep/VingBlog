
import service from "../appwrite/databasesConfig";
import { useEffect, useMemo } from "react";
import { useDispatch , useSelector} from "react-redux";
import {setallpost} from '../slices/SearchSlice'
import SelectA from "../components/SelectA";
export const useSearchPosts = () => {
    const dispatch = useDispatch();
    const allposts = useSelector((state) => state.search?.allposts);
    const QueryS = useSelector((state) => state.search?.searchQuery);
  useEffect(() => {
    service.getPosts()
    .then((post) => {
        dispatch(setallpost(post.rows || []))
    }).catch((error) => {
        console.log(error);
        
    })
  }, [dispatch])
 const ResultSearch =  useMemo(() => {
    const query = QueryS.trim().toLowerCase();
    if(!query) return [];
    return allposts.filter((post) => 
        post.title?.toLowerCase().includes(query) || 
        post.slug?.toLowerCase().includes(query)
    );
  } , [QueryS , allposts])
  return {ResultSearch}

}
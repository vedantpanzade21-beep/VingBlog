import { SearchIcon } from "lucide-react";
import React from "react"
import { useDispatch, useSelector } from "react-redux";
import { setisSearching  , deleteAllSearch} from "../slices/SearchSlice";

export default function SearchbtnIcon(){
    const dispatch = useDispatch();
    const issearch = useSelector((state) => state.search?.isSearching);
    const handleSearchClick = () => {
        if(issearch){
            dispatch(deleteAllSearch());
        }else {
            dispatch(setisSearching(true));
        }
    }
    return(
        <div className='h-20 bg-gray-200 dark:bg-zinc-700
         w-20 flex justify-center items-center p-0.5'>
            <button
            onClick={handleSearchClick}
            className='h-13 w-13 flex rounded-full accent-bg justify-center items-center p-0.5'
            >
                <SearchIcon 
                size={26}
                className="text-white"
               />
            </button>
        </div>
    );
}
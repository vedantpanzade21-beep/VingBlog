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
        <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gray-200 p-0.5 dark:bg-zinc-800">
            <button
            onClick={handleSearchClick}
            aria-label="Search posts"
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full accent-bg"
            >
                <SearchIcon 
                size={26}
                className="text-white"
               />
            </button>
        </div>
    );
}
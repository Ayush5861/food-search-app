import React, { useCallback, useState } from 'react'
import axios from 'axios'
const useUnsplash = () => {
  const[photos , setPhotos] = useState([]);
  const[loading , setLoading] = useState(false);
  const [error , setError] = useState(null);
  const [page , setPage] = useState(1);
  const[query , setQuery] = useState("");
  let [totalPages , setTotalPages] = useState(1);
    const fetchPhotos = useCallback(async (searchQuery , pageNumber = 1)=>{
        if(!searchQuery.trim()) return;
        try{
            setLoading(true);
            setError(null);
            const res = await axios.get(
                `https://api.unsplash.com/search/photos`,{
                    params : {
                        query : searchQuery,
                        per_page : 24,
                        page : pageNumber,
                        orientation: "landscape"

                    },
                    headers : {
                        Authorization : `Client-ID Rj_-u7QPdM2tgctkBO4wVVYNdPkf2PsOW_2J8Nl4zNY`
                    }
                }
            );
setPhotos(res.data.results);
setTotalPages(res.data.total_pages);
        }
        catch(err){
            setError("Failed to fetch images");
        } finally {
            setLoading(false);
        }
},[]);

const searchPhotos = (newQuery) =>{
    const trimmed = newQuery.trim();
    setQuery(trimmed);

    if(!trimmed) {
        setPhotos([]);
        setPage(1);
        return;
    }
    setPage(1);
    fetchPhotos(trimmed,1);
}
const nextPage = ()=>{
    let newPage;
   if(page>=totalPages){
    newPage = 1;
   }else{
    newPage = page+1;
   }
    setPage(newPage);
    fetchPhotos(query,newPage);
}
const prevPage = () =>{
   let newPage ;
  if(page===1){
    newPage = totalPages;
  }else{
    newPage = page-1;
  }
    setPage(newPage);
    fetchPhotos(query,newPage);
}
  return   {photos,loading,searchPhotos,error,nextPage,prevPage,page,query};
}

export default useUnsplash;
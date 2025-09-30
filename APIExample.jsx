import React, { useEffect, useState } from "react";
 
export default function APIExample(){
    const [data, setData]=useState([])
 
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res)=>res.json())
        .then((result)=>setData(result))
        .catch((error)=>console.log("Error : ", error))
    },[])
 
    return(
        <>
        <div>
            <h1>Posts</h1>
            {
                data.slice(0,5).map((item)=>(
                    <div key={item.id}>
                        <h4>{item.title}</h4>
                        <p>{item.body}</p>
                    </div>
                ))
            }
        </div>
        </>
    )
}
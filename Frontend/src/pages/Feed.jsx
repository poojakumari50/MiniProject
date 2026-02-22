import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Feed() {

    const [posts, setposts] = useState([
        {
            _id: "1",
            image:"https://upload.wikimedia.org/wikipedia/commons/c/c8/Altja_j%C3%B5gi_Lahemaal.jpg",
            caption:"Nautre heels everything gradually"
        }
    ])

    useEffect(()=>{

        axios.get("http://localhost:3000/posts")
        .then((res)=>{

            setposts(res.data.posts)
        })
    }, [] )

  return (
    <section className='feed-section'>
        {
            posts.length > 0 ? (
                posts.map((post) => (
                    <div key={post._id} className='post-card'>
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            )  : (
                <h1>No posts available</h1>
            )
        }
    </section>
  )
}

export default Feed
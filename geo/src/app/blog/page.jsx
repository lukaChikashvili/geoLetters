import { fetchQuery } from 'convex/nextjs'
import { api } from '../../../convex/_generated/api'
import Image from 'next/image';
import Link from 'next/link';


export default async function BlogPage () {
    
    const data = await fetchQuery(api.posts.getPosts);



    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-12 mt-24">

        <Link href = "/blog/create" className='absolute '>Create blog</Link>

        {data.map((value) => (
          <div
            key={value._id}
            className="mt-12 group bg-[#c87005]  rounded-2xl overflow-hidden shadow-lg hover:border-[#D4AF37] transition-all duration-300 hover:scale-[1.02]"
          >
            
            <div className="overflow-hidden">
              <img
                className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN2xImKuR9QKFt8RaP0dfYcHpRm00hh5DS0Q&s"
              />
            </div>
      
            <div className="p-5 space-y-3">
              <h2 className="text-xl font-semibold text-white group-hover:text-[#D4AF37] transition">
                {value.title}
              </h2>
      
              <p className="text-gray-400 text-sm line-clamp-3">
                {value.body}
              </p>
      
             
              <div className="flex justify-between items-center pt-4">
                <span className="text-xs text-gray-500">Read more →</span>
      
                <button className="text-sm px-3 py-1 rounded-lg border border-[#2a2a2a] text-gray-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition">
                  <Link href = {`/blog/${value._id}`}>Open</Link>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
}
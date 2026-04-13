import { fetchQuery } from "convex/nextjs";
import { api } from "../../../../convex/_generated/api";

export default async function BlogDetailPage({ params }) {
    
  const { id } = await params;

  const post = await fetchQuery(api.posts.getPostById, {
    id
  });

  console.log(params)

  if (!post) {
    return <div className="p-10 text-white">Post not found</div>;
  }

  return (
    <div className="max-w-3xl mx-auto mt-20 p-6 text-white">
      <img
        className="w-full h-80 object-cover rounded-2xl mb-6"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN2xImKuR9QKFt8RaP0dfYcHpRm00hh5DS0Q&s"
      />

      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>

      <p className="text-gray-300 leading-relaxed">{post.body}</p>
    </div>
  );
}
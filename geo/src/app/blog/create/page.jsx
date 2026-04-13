"use client"

import ProtectedRoutes from "@/components/ProtectedRoutes"
import { useMutation } from "convex/react"
import React, { useState, useTransition } from "react"
import { api } from "../../../../convex/_generated/api"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

export default function Create() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [isPending, startTransition] = useTransition();

  const router = useRouter();


  const mutation = useMutation(api.posts.createPost);


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
        toast.error("Fill in the form", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        return;
      }

      startTransition(() => {
        mutation({
            title: title,
            body: content
         });
         
         toast.success("your blog was published!");

         router.push("/blog");
      });
  }

  return (
    <ProtectedRoutes>
      <div className="min-h-screen flex items-center justify-center px-6 py-12">

        <div className="w-full max-w-4xl bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-xl p-8">

          
          <div className="mb-8">
            <h1 className="text-5xl font-bold text-gray-800">
              Create Blog Post
            </h1>
            <p className="text-gray-500 mt-2 text-xl">
              Share your knowledge about Georgian script ✍️
            </p>
          </div>

         
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">

            
            <div className="flex flex-col gap-2">
              <label className="text-xl text-gray-600">Title</label>
              <input
                type="text"
                placeholder="Enter blog title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition"
              />
            </div>

           
            <div className="flex flex-col gap-2">
              <label className="text-lg text-gray-600">Content</label>
              <textarea
                rows={8}
                placeholder="Write your blog content..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="px-4 py-3 rounded-lg border border-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition"
              />
            </div>

          
            <div className="flex justify-between items-center mt-4 ">

             

              <button disabled = {isPending}
                
                type="submit"
                className="w-full px-6 py-3 rounded-lg bg-[#D4AF37] text-white font-semibold shadow-md hover:scale-105 hover:shadow-lg transition-all"
              >
                {isPending ? (
    <>
      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      Publishing...
    </>
  ) : (
    "Publish 🚀"
  )}
              </button>

            </div>

          </form>
        </div>
      </div>
    </ProtectedRoutes>
  )
}
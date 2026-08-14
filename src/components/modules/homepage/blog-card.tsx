"use client";

import { BlogPost } from "@/types";
import { CalendarDays, Eye, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard = ({ post }: BlogCardProps) => {
  const formattedDate = new Date(post.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <article className="group text-white overflow-hidden rounded-2xl border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Thumbnail */}
      <div className="relative h-52 overflow-hidden bg-black/50">
        {post.thumbnail ? (
          <Image
            src={post.thumbnail}
            alt={post.title}
            width={320}
            height={180}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-5xl font-bold text-white/30">
              {post.title.charAt(0)}
            </span>
          </div>
        )}

        {/* Featured Badge */}
        {post.isFeatured && (
          <span className="absolute left-4 top-4 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-yellow-900 shadow-sm">
            Featured
          </span>
        )}

        {/* Status */}
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-green-600 backdrop-blur-sm">
          {post.status}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Tags */}
        <div className="mb-3 flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600"
            >
              #{tag}
            </span>
          ))}

          {post.tags.length > 3 && (
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-500">
              +{post.tags.length - 3}
            </span>
          )}
        </div>

        {/* Title */}
        <h2 className="mb-2 line-clamp-2 text-xl font-bold leading-tight text-gray-900 transition-colors group-hover:text-indigo-600">
          {post.title}
        </h2>

        {/* Description */}
        <p className="mb-5 line-clamp-2 text-sm leading-6 text-gray-500">
          {post.content}
        </p>

        {/* Meta */}
        <div className="mb-5 flex flex-wrap items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <CalendarDays size={15} />
            <span>{formattedDate}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Eye size={15} />
            <span>{post.views} views</span>
          </div>

          <div className="flex items-center gap-1.5">
            <MessageCircle size={15} />
            <span>{post._count.comments} comments</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            <p className="text-xs text-gray-400">Author</p>
            <p className="max-w-37.5 truncate text-sm font-medium text-gray-700">
              {post.authorId}
            </p>
          </div>
        </div>

        <Link className="bg-gray-400 text-black p-3 rounded-lg" href={`/blog/${post?.id}`}>See Details</Link>
      </div>
    </article>
  );
};

export default BlogCard;

import { formatDate } from "@/utils/formatDate";
import Image from "next/image";
import { FC } from "react";

interface BlogPost {
  title: string;
  shortDescription: string;
  cover: string;
  slug: string;
  category: string;
  publishedDate: string;
}
interface BlogCardProps {
  blog: BlogPost;
}
export const BlogCard: FC<BlogCardProps> = ({ blog }) => {
  const { title, slug, cover, publishedDate, category } = blog;
  return (
    <div className="mx-auto max-w-[400px]">
      <a href={`/blog/${slug}`} className="no-underline">
        <div
          key={slug}
          className="flex transform flex-col gap-3 transition-transform hover:scale-105"
        >
          <figure className="relative h-48 w-full overflow-hidden">
            <Image
              priority={true}
              src={cover}
              fill={true}
              sizes={"100%"}
              alt={title}
              className="h-full w-full rounded-xl bg-gray-200 object-cover"
            />
          </figure>

          <div className="mt-1 flex items-center gap-2">
            <span className="w-fit rounded-xl bg-violet-100 px-3 py-1 text-sm font-bold text-violet-700">
              {category}
            </span>
            <p className="text-sm font-semibold text-gray-500">
              {formatDate(publishedDate)}
            </p>
          </div>

          <h3 className="hover:text-theme mb-2 text-xl font-bold transition-colors duration-200">
            {title}
          </h3>
        </div>
      </a>
    </div>
  );
};

export default BlogCard;

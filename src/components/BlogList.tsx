import {FC} from 'react'
import BlogCard from './BlogCard'

interface Blog {
  title:string,
  cover:string,
  slug:string,
  category:string,
  publishedDate:string,
  shortDescription:string,
}
interface BlogListProps{
  blogs:Blog[]
}

const BlogList:FC<BlogListProps> = ({blogs}) => {
  return (
    <div className='grid gap-x-14 gap-y-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
      {blogs.map((blog,index)=>(
        <BlogCard blog={blog} key={index}/>
      ))}
    </div>
  )
}

export default BlogList
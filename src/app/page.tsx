import Navbar from "@/components/Navbar";
import Hero from '@/components/Hero'
import BlogList from "@/components/BlogList";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import CategoryList from "@/components/CategoryList";
import SectionHeading from "@/components/SectionHeading";
import Faqs from '@/components/Faqs'
import { categories } from "@/appData/categories";
import { faqs } from "@/appData/faqs";
import { getBlogs } from "@/services/blogs";
export default async function Home() {
  const posts = await getBlogs()
  console.log(posts)
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <section className="mx-auto my-12 max-w-6xl px-3">
          <Hero title="Resources Library"/>
          <CategoryList categories={categories}/>
          <SectionHeading title="Latest Articles"/>
          <BlogList blogs={posts} />
        </section>

        <Faqs items={faqs} />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}

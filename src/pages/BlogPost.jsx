import React from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogs } from "../data/blogs";
import AnimatedSection from "../components/ui/AnimatedSection";
import PageTransition from "../components/ui/PageTransition";

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogs.find((b) => b.slug === slug);

  if (!post) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen">
        <h1 className="text-4xl font-bold text-dark mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-primary hover:underline">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <PageTransition className="flex flex-col min-h-screen bg-neutral pt-24 pb-16">
      <Helmet>
        <title>{post.title} | Precision Control Instruments Blog</title>
        <meta name="description" content={post.summary} />
      </Helmet>

      <main className="container mx-auto px-4 max-w-4xl">
        <AnimatedSection animationType="slideLeft" className="mb-6">
          <Link
            to="/blog"
            className="text-primary hover:underline text-sm font-semibold"
          >
            &larr; Back to all posts
          </Link>
        </AnimatedSection>

        <AnimatedSection
          animationType="fadeUp"
          className="bg-white rounded-2xl shadow-sm overflow-hidden"
        >
          {/* Header Image */}
          <div className="aspect-video w-full bg-gray-200">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>

          <div className="p-8 md:p-12">
            <div className="text-sm text-accent font-bold mb-4 uppercase tracking-wider">
              {post.date}
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-8 leading-tight">
              {post.title}
            </h1>

            <div className="prose prose-lg prose-blue max-w-none text-gray-700">
              <p>{post.summary}</p>
              <p>{post.content}</p>
              {/* This is placeholder content. In a real app, this might parse HTML or markdown */}
              <p>
                Voluptate non exercitation esse qui enim cupidatat. Quis et
                minim irure minim minim exercitation duis amet non magna
                exercitation pariatur et. Deserunt amet proident mollit do est
                duis nostrud ipsum et ea nostrud eu nulla sint. Dolore dolor
                occaecat nulla veniam.
              </p>
              <p>
                Adipisicing eiusmod eu reprehenderit commodo sunt ipsum
                incididunt est do pariatur fugiat irure magna. Duis magna fugiat
                dolore aliquip eiusmod non esse fugiat id proident. Tempor est
                ad est labore qui reprehenderit est magna non mollit id.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </main>
    </PageTransition>
  );
};

export default BlogPost;

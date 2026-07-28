import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogs } from "../data/blogs";
import AnimatedSection from "../components/ui/AnimatedSection";
import PageTransition from "../components/ui/PageTransition";

const Blog = () => {
  return (
    <PageTransition className="flex flex-col min-h-screen bg-neutral">
      <Helmet>
        <title>Blog & News | Precision Control Instruments Instruments</title>
        <meta
          name="description"
          content="Stay updated with the latest news and insights on power conditioning equipment."
        />
      </Helmet>

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-primary text-white text-center overflow-hidden">
        <AnimatedSection
          animationType="scaleUp"
          className="container mx-auto px-4 relative z-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Latest News & Articles
          </h1>
          <p className="text-lg md:text-xl text-primary-light max-w-2xl mx-auto">
            Insights, updates, and technical deep-dives from our experts.
          </p>
        </AnimatedSection>
      </section>

      {/* Main Content */}
      <main className="flex-grow py-16">
        <div className="container mx-auto px-4">
          <AnimatedSection
            stagger={true}
            animationType="fadeUp"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {blogs.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-video bg-gray-200 overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  <div className="absolute inset-0 bg-gray-200 items-center justify-center text-gray-500 hidden">
                    No Image
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs text-accent font-bold mb-2 uppercase tracking-wider">
                    {post.date}
                  </div>
                  <h2 className="text-xl font-bold text-dark mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-6 line-clamp-3">
                    {post.summary}
                  </p>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    Read Article
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </main>
    </PageTransition>
  );
};

export default Blog;

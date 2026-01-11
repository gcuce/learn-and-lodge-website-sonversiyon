"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { blogPosts } from "@/lib/blog-data"

interface BlogSectionProps {
  language: "TR" | "EN"
  showViewAllButton?: boolean
  limit?: number
}

export function BlogSection({
  language,
  showViewAllButton = true,
  limit,
}: BlogSectionProps) {
  return (
    <section id="blog" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            BLOG
          </h2>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts
            .slice(0, limit ?? blogPosts.length)
            .map((post) => (
              <Card
                key={post.slug}
                className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={
                      language === "EN" && post.titleEn
                        ? post.titleEn
                        : post.title
                    }
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                    {language === "EN" && post.titleEn
                      ? post.titleEn
                      : post.title}
                  </h3>

                  <p className="text-muted-foreground mb-4 line-clamp-3 flex-1">
                    {language === "EN" && post.excerptEn
                      ? post.excerptEn
                      : post.excerpt}
                  </p>

                  {/* ONLY READ MORE */}
                  <div className="flex justify-end mt-auto">
                    <Link href={`/blog/${post.slug}`}>
                      <Button
                        variant="link"
                        className="text-primary p-0 h-auto font-semibold"
                      >
                        {language === "EN"
                          ? "Read More →"
                          : "Devamını Oku →"}
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
        </div>

        {/* View All Button (Homepage only) */}
        {showViewAllButton && (
          <div className="text-center mt-12">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#8B9A5B] hover:text-[#6B7A3B] transition-colors text-lg font-medium"
            >
              {language === "EN"
                ? "View All Blog Posts"
                : "Tüm Blog Yazılarını Gör"} →
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

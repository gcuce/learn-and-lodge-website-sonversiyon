"use client"

import { getBlogPost, blogPosts } from "@/lib/blog-data"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function BlogPostClient({ slug }: { slug: string }) {
  const { language } = useLanguage()
  const post = getBlogPost(slug)

  if (!post) notFound()

  const title =
    language === "EN" && post.titleEn ? post.titleEn : post.title
  const content =
    language === "EN" && post.contentEn ? post.contentEn : post.content

  // next post
  const currentIndex = blogPosts.findIndex(p => p.slug === post.slug)
  const nextPost = blogPosts[currentIndex + 1]

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <div className="border-b border-foreground/10 sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <Link href="/blog">
            <Button variant="ghost" className="gap-2 font-medium">
              <ArrowLeft className="h-4 w-4" />
              {language === "EN" ? "Back to Blog" : "Blog'a Dön"}
            </Button>
          </Link>
        </div>
      </div>

      {/* HERO – title bottom-left */}
      <div className="relative h-[420px] w-full">
        <Image
          src={post.image || "/placeholder.svg"}
          alt={title}
          fill
          className="object-cover"
        />

        {/* Gradient for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        {/* Title */}
        <div className="absolute bottom-0 left-0 p-6 md:p-10 max-w-4xl">
          <h1
            className="
              text-white
              text-3xl md:text-4xl lg:text-[52px]
              font-extrabold
              leading-tight
              mb-4
            "
          >
            {title}
          </h1>

          <div className="flex items-center gap-2 text-sm text-white/80">
            <Calendar className="h-4 w-4" />
            <span>
              {new Date(post.date).toLocaleDateString(
                language === "EN" ? "en-GB" : "tr-TR",
                { year: "numeric", month: "long", day: "numeric" }
              )}
            </span>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <article className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-14 max-w-6xl mx-auto">
          {/* MAIN CONTENT */}
          <div>
  <div className="max-w-none">
  {content
    .split("\n\n")
    .map((paragraph, index) => {
      const isFirst = index === 0
      const isSection =
        paragraph.trim() === "Gelişme" ||
        paragraph.trim() === "Sonuç"

      if (isSection) {
        return (
          <h2
            key={index}
            className="mt-16 mb-6 text-2xl font-semibold text-foreground"
          >
            {paragraph}
          </h2>
        )
      }

      return (
        <p
          key={index}
          className={`
            ${isFirst
              ? "text-[18.5px] text-foreground font-medium"
              : "text-[17px] text-muted-foreground"}
            leading-[1.9] mb-10
          `}
        >
          {paragraph}
        </p>
      )
    })}
</div>



            {/* CTA */}
            <div className="mt-24 p-10 rounded-xl border-2 border-primary/40 bg-background">
              <h3 className="text-2xl font-bold mb-4 tracking-tight">
                {language === "EN"
                  ? "Let's determine the best education path for you"
                  : "Size en uygun eğitim yolunu birlikte belirleyelim"}
              </h3>

              <p className="text-muted-foreground mb-6">
                {language === "EN"
                  ? "Contact us for guidance about studying in the UK."
                  : "İngiltere'de eğitim hakkında merak ettikleriniz için bizimle iletişime geçin."}
              </p>

              <a
                href="https://wa.me/905458503997"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-[#566238] hover:bg-[#6b7845]">
                  {language === "EN"
                    ? "Contact via WhatsApp"
                    : "WhatsApp ile İletişime Geç"}
                </Button>
              </a>
            </div>

            {/* Back */}
            <div className="mt-20 text-center">
              <Link href="/blog">
                <Button variant="outline" className="gap-2 font-medium">
                  <ArrowLeft className="h-4 w-4" />
                  {language === "EN"
                    ? "Back to All Blog Posts"
                    : "Tüm Blog Yazılarına Dön"}
                </Button>
              </Link>
            </div>
          </div>

          {/* SIDE PANEL */}
          <aside className="hidden lg:block pl-6 border-l border-foreground/10">
            <div className="sticky top-28 space-y-6">
               {/* NEXT POST */}
              {nextPost && (
                <div className="p-6 border-2 border-foreground/20 rounded-xl bg-background">
                  <p className="font-semibold mb-4 tracking-wide uppercase text-sm">
                    {language === "EN" ? "Next Article" : "Sonraki Yazı"}
                  </p>

                  <Link href={`/blog/${nextPost.slug}`} className="group block">
                    <div className="relative w-full h-40 mb-4 overflow-hidden rounded-lg border">
                      <Image
                        src={nextPost.image || "/placeholder.svg"}
                        alt={
                          language === "EN" && nextPost.titleEn
                            ? nextPost.titleEn
                            : nextPost.title
                        }
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>

                    <h3 className="text-lg font-semibold leading-snug group-hover:text-primary transition">
                      {language === "EN" && nextPost.titleEn
                        ? nextPost.titleEn
                        : nextPost.title}
                    </h3>

                    <span className="inline-block mt-3 text-sm font-medium text-primary">
                      {language === "EN"
                        ? "Read next →"
                        : "Sonraki yazıyı oku →"}
                    </span>
                  </Link>
                </div>
              )}
              {/* TAGS */}
              <div className="p-6 border-2 border-foreground/20 rounded-xl bg-background">
                <p className="font-semibold mb-4 tracking-wide uppercase text-sm">
                  {language === "EN" ? "Topics" : "Etiketler"}
                </p>

                <div className="flex flex-wrap gap-3">
                  {post.tags.map(tag => (
                    <span
                      key={tag}
                      className="
                        px-4 py-2
                        text-sm font-medium
                        border-2 border-foreground/20
                        rounded-md
                        text-foreground
                        hover:border-primary
                        hover:text-primary
                        hover:bg-primary/5
                        cursor-pointer
                        transition
                      "
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 h-1 w-12 bg-primary" />
              </div>

             

              {/* QUICK BACK */}
              <Link href="/blog">
                <Button variant="outline" className="w-full font-medium">
                  ← Blog
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </div>
  )
}

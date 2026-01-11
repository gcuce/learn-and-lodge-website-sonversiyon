"use client"

import  BlogSection  from "@/components/blog-section"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export default function BlogListPage() {
  const { language } = useLanguage()

  return (
    <main className="py-10">
      <div className="container mx-auto px-4 mb-8">
        <Link href="/">
          <Button variant="outline">
            {language === "EN"
              ? "← Back to Home"
              : "← Anasayfaya Dön"}
          </Button>
        </Link>
      </div>

      <BlogSection
        language={language}
        showViewAllButton={false}
      />
    </main>
  )
}

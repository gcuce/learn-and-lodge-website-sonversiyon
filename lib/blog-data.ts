import londraRehberi from "./blog/posts/londra-rehberi"
import londraIlkHafta from "./blog/posts/londra-ilk-hafta"
import IngiltereYasamMaliyetleri from "./blog/posts/ingiltere-yasam-maliyetleri"
import LondraMarketKulturu from "./blog/posts/londra-market-kulturu"
import LondraUlasimRehberi from "./blog/posts/londra-ulasim-rehberi"
import LondraBolgeRehberi from "./blog/posts/londra-bolge-rehberi"


export interface BlogPost {
  slug: string
  title: string
  titleEn: string
  excerpt: string
  excerptEn: string
  image: string
  category: string
  categoryEn: string
  content: string
  contentEn: string
  tags: string[]
  date: string
}


export const blogPosts: BlogPost[] = [
  londraRehberi,
  londraIlkHafta,
  IngiltereYasamMaliyetleri,
  LondraMarketKulturu,
  LondraUlasimRehberi,
  LondraBolgeRehberi,
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())


export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts
}

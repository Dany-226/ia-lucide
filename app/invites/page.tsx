import type { Metadata } from 'next';
import { collectionPageJsonLd, jsonLdHtml, pageMetadata } from '@/lib/seo';
import { getAllArticles } from '@/lib/articles';
import ArticleCard from '@/components/ArticleCard';

const PAGE_DESCRIPTION =
  "Articles invités sur ialucide : d'autres publications éclairent l'IA au travail, avec les mêmes règles de sources datées et de limites affichées.";

export const metadata: Metadata = pageMetadata({
  title: "Articles invités",
  description: PAGE_DESCRIPTION,
  path: "/invites/",
});

export default function InvitesPage() {
  const articles = getAllArticles().filter(a => a.category === 'invites');
  const jsonLd = collectionPageJsonLd({
    name: "Articles invités sur ialucide",
    description: PAGE_DESCRIPTION,
    path: '/invites/',
    items: articles.map((a) => ({ name: a.title, url: `/article/${a.slug}/` })),
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <section className="pt-32 pb-16 bg-[#1c1c17]">
        <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
          <span className="font-mono text-xs font-bold tracking-[0.4em] uppercase text-[#c9a84c] mb-6 block">
            Autres regards
          </span>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#fcf9f0] leading-tight mb-6"
            style={{ letterSpacing: '-0.02em' }}
          >
            Invités
          </h1>
          <p className="text-base text-[#a8a59c] max-w-xl mx-auto leading-relaxed">
            ialucide raconte l&apos;IA métier par métier, sans effet d&apos;annonce. Une seule rédaction ne voit pas tout : nous accueillons ici d&apos;autres publications, quand elles apportent un éclairage que nous n&apos;avons pas. Mêmes règles que le reste du site : sources primaires datées, prix hors taxes, une partie « la limite à connaître », aucun lien affilié. Les analyses restent celles de leurs auteurs.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#fcf9f0]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex items-center gap-6 mb-12 md:mb-16">
            <div className="h-px flex-1 bg-[#c9a84c]/20" />
            <h2 className="font-mono text-xs font-bold tracking-[0.4em] uppercase text-[#8a6a1c]">
              {articles.length} article{articles.length > 1 ? 's' : ''} invité{articles.length > 1 ? 's' : ''}
            </h2>
            <div className="h-px flex-1 bg-[#c9a84c]/20" />
          </div>

          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {articles.map(article => (
                <ArticleCard key={article.slug} {...article} />
              ))}
            </div>
          ) : (
            <p className="text-center text-[#6b6b6b] font-mono text-sm">Aucun article pour le moment.</p>
          )}
        </div>
      </section>
    </>
  );
}

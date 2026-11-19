import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeBlogSection, type HomeBlogArticle } from "@/data/home";

function ArticleCard({ article, index }: { article: HomeBlogArticle; index: number }) {
  return (
    <article
      className={`min-w-0 flex-col gap-sp-16 ${index === 0 ? "flex" : "hidden lg:flex"}`}
    >
      <div className="relative h-[220px] w-full overflow-hidden rounded-[var(--radius-m)] p-sp-12 lg:h-[260px] lg:rounded-[var(--radius-l)] lg:p-sp-16">
        {article.mobileImageSrc && (
          <Image
            src={article.mobileImageSrc}
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 1023px) 342px, 0px"
            className="object-cover object-bottom lg:hidden"
          />
        )}
        <Image
          src={article.imageSrc}
          alt=""
          aria-hidden
          fill
          sizes="(min-width: 1024px) 421px, 0px"
          className="object-cover object-bottom"
        />
        <span className="relative inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-black/25 px-sp-12 py-sp-4 text-[12px] font-medium text-ice-white lg:px-sp-16 lg:py-sp-6 lg:text-[14px]">
          {article.category}
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-sp-24">
        <h3 className="type-h5 text-jet-black">{article.title}</h3>
        <div className="flex min-w-0 items-center justify-between gap-sp-8">
          <div className="flex min-w-0 items-center gap-sp-8 lg:gap-sp-12">
            <Image
              src={article.authorImageSrc}
              alt=""
              aria-hidden
              width={24}
              height={24}
              className="size-[20px] shrink-0 rounded-[var(--radius-s)] object-cover lg:size-[24px]"
            />
            <span className="text-[14px] text-jet-black lg:text-[16px]">
              {article.author}
            </span>
          </div>
          <span className="shrink-0 text-[14px] text-steel-gray lg:text-[16px]">
            {article.date}
          </span>
        </div>
      </div>
    </article>
  );
}

export function Blog() {
  const { label, title, description, buttonLabel, articles } = homeBlogSection;

  return (
    <Container>
      <Section id="blog" className="bg-ice-white py-sp-32 lg:py-sp-48">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-64">
          <div className="flex flex-col items-center gap-sp-12 text-center">
            <Label>{label}</Label>
            <h2 className="type-h2 max-w-[800px] text-jet-black">{title}</h2>
            <p className="max-w-[700px] text-[14px] text-steel-gray lg:text-[16px]">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-sp-24 lg:grid-cols-3">
            {articles.map((article, index) => (
              <ArticleCard key={article.title} article={article} index={index} />
            ))}
          </div>

          <div className="flex items-center justify-between gap-sp-16">
            <div aria-hidden="true" className="flex items-center gap-sp-8 lg:gap-sp-12">
              <span className="inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue lg:size-[40px]">
                <Icon name="chevron-left" size={12} className="lg:hidden" />
                <Icon name="chevron-left" size={16} className="hidden lg:inline-block" />
              </span>
              <span className="inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue lg:size-[40px]">
                <Icon name="chevron-right" size={12} className="lg:hidden" />
                <Icon name="chevron-right" size={16} className="hidden lg:inline-block" />
              </span>
            </div>
            <Button variant="secondary">{buttonLabel}</Button>
          </div>
        </div>
      </Section>
    </Container>
  );
}

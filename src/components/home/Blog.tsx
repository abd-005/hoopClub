import { BlogCarousel } from "@/components/home/BlogCarousel";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeBlogSection } from "@/data/home";

export function Blog() {
  const { label, title, description, buttonLabel, articles } = homeBlogSection;

  const header = (
    <div className="flex flex-col items-center gap-sp-12 text-center">
      <div data-blog-label="" className="flex">
        <Label>{label}</Label>
      </div>
      <h2 data-blog-title="" className="type-h2 max-w-[800px] text-jet-black">
        {title}
      </h2>
      <p data-blog-desc="" className="max-w-[780px] text-[14px] text-steel-gray lg:text-[16px]">
        {description}
      </p>
    </div>
  );

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <div data-section="blog">
        <Section
          id="blog"
          className="rounded-[var(--radius-m)] bg-ice-white py-sp-16 lg:rounded-[var(--radius-l)] lg:pb-sp-48 lg:pt-[40px]"
        >
          <BlogCarousel
            header={header}
            articles={articles}
            cta={
              <Button variant="secondary" href="/programs">
                {buttonLabel}
              </Button>
            }
          />
        </Section>
      </div>
    </Container>
  );
}

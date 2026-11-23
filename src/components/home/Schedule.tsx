import { ScheduleShowcase } from "@/components/home/ScheduleShowcase";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { homeScheduleSection } from "@/data/home";

export function Schedule() {
  const { label, title, description, buttonLabel, days } = homeScheduleSection;

  const header = (
    <div className="flex flex-col items-center gap-sp-12 text-center">
      <div data-schedule-label="" className="flex">
        <Label>{label}</Label>
      </div>
      <h2 data-schedule-title="" className="type-h2 text-jet-black">
        {title}
      </h2>
      <p data-schedule-desc="" className="type-t3 max-w-[720px] text-steel-gray lg:text-[16px]">
        {description}
      </p>
    </div>
  );

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <section id="schedule" data-section="schedule">
        <ScheduleShowcase header={header} days={days} buttonLabel={buttonLabel} />
      </section>
    </Container>
  );
}

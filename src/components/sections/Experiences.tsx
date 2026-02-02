import ExperienceCard, {
  WineGlassIcon,
  FrameIcon,
  UtensilsIcon,
} from '@/components/ui/ExperienceCard';

const experiences = [
  {
    icon: <WineGlassIcon />,
    title: 'Rooftop Bar',
    description:
      'Savor craft cocktails and Southern cuisine beneath the stars on our rooftop terrace overlooking Charleston Harbor.',
  },
  {
    icon: <FrameIcon />,
    title: 'Curated Art Tours',
    description:
      'Explore our carefully curated collection of local Charleston artists, guided by our in-house art historian.',
  },
  {
    icon: <UtensilsIcon />,
    title: 'Private Dining',
    description:
      'Indulge in an intimate culinary journey with our private chef experience, featuring seasonal Lowcountry cuisine.',
  },
];

export default function Experiences() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="font-display text-3xl font-semibold text-linden-800 md:text-4xl">
            The Linden Experience
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-linden-500">
            Beyond a place to stay, discover moments that define your Charleston journey.
          </p>
        </div>

        {/* Experience Cards Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {experiences.map((experience) => (
            <ExperienceCard
              key={experience.title}
              icon={experience.icon}
              title={experience.title}
              description={experience.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

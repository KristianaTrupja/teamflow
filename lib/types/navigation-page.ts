export type StatCard = {
  label: string;
  value: string;
  hint: string;
};

export type NavigationPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  stats: StatCard[];
};

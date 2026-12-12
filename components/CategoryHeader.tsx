import { CategoryColor } from "@/lib/gameData";

interface CategoryHeaderProps {
  name: string;
  badge: string;
  color: CategoryColor;
}

const bgByColor: Record<CategoryColor, string> = {
  maroon: "bg-maroon",
  green: "bg-deep-green",
};

export default function CategoryHeader({ name, badge, color }: CategoryHeaderProps) {
  return (
    <div
      className={`w-full ${bgByColor[color]} px-6 sm:px-10 py-5 sm:py-7 flex items-center justify-between`}
    >
      <h1 className="font-serif font-extrabold text-cream text-3xl sm:text-4xl md:text-5xl">
        {name}
      </h1>
      <span className="font-sans font-extrabold text-white text-lg sm:text-xl md:text-2xl tracking-wide text-right">
        {badge}
      </span>
    </div>
  );
}

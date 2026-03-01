import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs() {
  const paths = ["Home", "Clothings", "Men's wear", "Summer clothing"];

  return (
    <nav className="hidden md:flex items-center gap-2 text-gray-400 text-sm py-5">
      {paths.map((path, index) => (
        <div key={path} className="flex items-center gap-2">
          <span className={index === paths.length - 1 ? "text-gray-800 font-medium" : "cursor-pointer hover:text-gray-600"}>
            {path}
          </span>
          {index < paths.length - 1 && <ChevronRight size={16} className="text-gray-300" />}
        </div>
      ))}
    </nav>
  );
}
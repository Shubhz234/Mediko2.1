import { cn } from "@/lib/utils";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid w-full max-w-7xl grid-cols-1 gap-3 sm:gap-4 md:gap-6 auto-rows-[15rem] sm:auto-rows-[18rem] md:auto-rows-[20rem] lg:auto-rows-[22rem] sm:grid-cols-2 lg:grid-cols-3 px-3 sm:px-4 md:px-0",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "group/bento shadow-md hover:shadow-xl row-span-1 flex flex-col justify-between space-y-2 sm:space-y-3 md:space-y-4 rounded-xl border border-neutral-200 bg-white p-3 sm:p-4 md:p-5 lg:p-6 transition-all duration-300 hover:scale-[1.01] sm:hover:scale-[1.02] dark:border-white/[0.2] dark:bg-black dark:shadow-none min-h-[15rem] sm:min-h-[18rem] md:min-h-[20rem] lg:min-h-[22rem] w-full overflow-hidden",
        className,
      )}
    >
      <div className="flex-1 min-h-0 overflow-hidden">
        {header}
      </div>
      <div className="transition-all duration-300 group-hover/bento:translate-x-0.5 sm:group-hover/bento:translate-x-1 flex-shrink-0 space-y-1 sm:space-y-2">
        <div className="flex items-center gap-1 sm:gap-2">
          {icon}
        </div>
        <div className="font-sans text-sm sm:text-base md:text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight break-words hyphens-auto">
          {title}
        </div>
        <div className="font-sans text-xs sm:text-sm font-normal text-neutral-600 dark:text-neutral-300 leading-relaxed">
          {description}
        </div>
      </div>
    </div>
  );
};

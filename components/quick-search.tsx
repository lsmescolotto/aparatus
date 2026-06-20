import {Eye, Footprints, Scissors, Sparkles, User, Waves} from "lucide-react";
import Link from "next/link";
import React from "react";

import {SectionScroller} from "./ui/app";

const QuickSearch = () => {
  const quickSearchOptions = [
    {search: "cabelo", icon: Scissors},
    {search: "barba", icon: User},
    {search: "acabamento", icon: Sparkles},
    {search: "sobrancelha", icon: Eye},
    {search: "pezinho", icon: Footprints},
    {search: "progressiva", icon: Waves},
  ];

  const QuickSearchItem = ({
    search,
    icon: Icon,
  }: {
    search: string;
    icon: React.ElementType;
  }) => {
    return (
      <Link
        href={`/barbershops?search=${search}`}
        className="border-border bg-card-background flex shrink-0 items-center justify-center gap-3 rounded-3xl border px-4 py-2"
      >
        <Icon className="size-4" />
        <span className="text-card-foreground text-sm font-medium capitalize">
          {search?.toLowerCase()}
        </span>
      </Link>
    );
  };

  return (
    <SectionScroller>
      {quickSearchOptions.map((item) => (
        <QuickSearchItem
          key={item?.search}
          search={item?.search}
          icon={item?.icon}
        />
      ))}
    </SectionScroller>
  );
};

export default QuickSearch;

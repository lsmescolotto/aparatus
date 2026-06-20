import React from "react";

export const PageContainer = ({children}: {children: React.ReactNode}) => {
  return <div className="space-y-8 p-5">{children}</div>;
};

export const SectionTitle = ({children}: {children: React.ReactNode}) => {
  return <h3 className="text-xs font-bold uppercase">{children}</h3>;
};

export const SectionContainer = ({children}: {children: React.ReactNode}) => {
  return <div className="space-y-3">{children}</div>;
};

export const SectionScroller = ({children}: {children: React.ReactNode}) => {
  return (
    <div className="flex gap-4 overflow-x-auto [&::-webkit-scrollbar]:hidden">
      {children}
    </div>
  );
};

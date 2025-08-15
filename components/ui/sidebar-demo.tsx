"use client";

import * as React from "react";
import { useSwipeable } from "react-swipeable";
import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface TabItem {
  id: string;
  label: string;
  mobileLabel?: string;
  icon?: React.ElementType;
  iconClassName?: string;
}

interface ScrollableTabsProps extends React.ComponentProps<typeof Tabs> {
  tabItems: TabItem[];
  children: React.ReactNode;
}

export function ScrollableTabs({ tabItems, children, ...props }: ScrollableTabsProps) {
  const [isDragging, setIsDragging] = React.useState(false);
  const [startX, setStartX] = React.useState(0);
  const [scrollLeft, setScrollLeft] = React.useState(0);
  const tabsRef = React.useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (tabsRef.current?.offsetLeft || 0));
    setScrollLeft(tabsRef.current?.scrollLeft || 0);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    if (!tabsRef.current) return;
    const x = e.pageX - (tabsRef.current.offsetLeft || 0);
    const walk = (x - startX) * 2;
    tabsRef.current.scrollLeft = scrollLeft - walk;
  };

  // Retrieve swipe handlers
  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      if (tabsRef.current) {
        tabsRef.current.scrollLeft += 200;
      }
    },
    onSwipedRight: () => {
      if (tabsRef.current) {
        tabsRef.current.scrollLeft -= 200;
      }
    },
    trackMouse: true,
  });

  // Instead of deleting the ref, we'll destructure the handlers we need
  const { ref: _ref, ...handlers } = swipeHandlers;

  const scrollToActiveTab = (tabId: string) => {
    const activeTab = document.getElementById(tabId);
    if (activeTab && tabsRef.current) {
      const tabsRect = tabsRef.current.getBoundingClientRect();
      const activeTabRect = activeTab.getBoundingClientRect();
      const scrollOffset = activeTabRect.left - tabsRect.left - (tabsRect.width - activeTabRect.width) / 2;
      tabsRef.current.scrollLeft += scrollOffset;
    }
  };

  return (
    <Tabs {...props}>
      <div className="relative">
        <div
          ref={(el) => {
            tabsRef.current = el;
            // Apply the swipeable ref
            if (typeof _ref === 'function') {
              _ref(el);
            }
          }}
          className="overflow-x-auto scrollbar-none"
          {...handlers}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
        >
          <TabsList className="inline-flex min-w-full">
            {tabItems.map((item) => {
              const Icon = item.icon;
              return (
                <TabsTrigger
                  key={item.id}
                  value={item.id}
                  className="flex-shrink-0 data-[state=active]:bg-accent/50"
                  onClick={() => scrollToActiveTab(item.id)}
                >
                  {Icon && (
                    <Icon className={cn("mr-2 h-4 w-4", item.iconClassName)} />
                  )}
                  <span className="hidden md:inline">{item.label}</span>
                  <span className="md:hidden">{item.mobileLabel || item.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent" />
      </div>
      {children}
    </Tabs>
  );
}

export { TabsContent } from "@/components/ui/tabs";
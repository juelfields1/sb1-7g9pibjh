"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { X } from "lucide-react";
import { Command, CommandGroup, CommandItem } from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export type Option = {
  label: string;
  value: string;
};

interface MultiSelectProps {
  options: Option[];
  selected: string[] | undefined;
  onChange: (selected: string[]) => void;
  placeholder?: string;
  className?: string;
}

export const MultiSelect = ({
  options,
  selected,
  onChange,
  placeholder = "Select options...",
  className,
}: MultiSelectProps) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [open, setOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState("");

  // Ensure selected is always an array, even if it's undefined or null
  const selectedValues = Array.isArray(selected) ? selected : [];

  const handleSelect = React.useCallback(
    (option: Option) => {
      const isSelected = selectedValues.includes(option.value);
      const newSelectedValues = isSelected
        ? selectedValues.filter((value) => value !== option.value)
        : [...selectedValues, option.value];
      
      onChange(newSelectedValues);
      setInputValue("");
    },
    [onChange, selectedValues]
  );

  const handleRemove = React.useCallback(
    (option: Option) => {
      onChange(selectedValues.filter((value) => value !== option.value));
    },
    [onChange, selectedValues]
  );

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Backspace" && !inputValue && selectedValues.length > 0) {
        onChange(selectedValues.slice(0, -1));
      }
    },
    [inputValue, onChange, selectedValues]
  );

  // This ensures we have a valid command that won't try to iterate over undefined
  return (
    <Command
      className={cn(
        "overflow-visible bg-transparent",
        className
      )}
      shouldFilter={inputValue.length > 0}
      filter={(value, search) => {
        if (value.toLowerCase().includes(search.toLowerCase())) return 1;
        return 0;
      }}
    >
      <div
        className="group rounded-md border border-input px-3 py-2 text-sm ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2"
        onClick={() => {
          inputRef.current?.focus();
        }}
      >
        <div className="flex flex-wrap gap-1">
          {selectedValues.map((value) => {
            const option = options.find((opt) => opt.value === value);
            if (!option) return null;
            
            return (
              <Badge
                key={value}
                variant="secondary"
                className="rounded-sm px-1 py-0 font-normal"
              >
                {option.label}
                <button
                  type="button"
                  className="ml-1 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemove(option);
                  }}
                >
                  <X className="h-3 w-3" />
                  <span className="sr-only">Remove {option.label}</span>
                </button>
              </Badge>
            );
          })}

          <CommandPrimitive.Input
            ref={inputRef}
            value={inputValue}
            onValueChange={setInputValue}
            onBlur={() => setOpen(false)}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={selectedValues.length === 0 ? placeholder : ""}
            className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground min-w-[120px] h-5"
          />
        </div>
      </div>
      <div className="relative">
        {open && (
          <div className="absolute top-0 z-10 w-full rounded-md border bg-popover text-popover-foreground shadow-md outline-none">
            <CommandGroup className="h-full overflow-auto max-h-[200px]">
              {options.length > 0 ? (
                options
                  .filter((option) => 
                    inputValue === "" || 
                    option.label.toLowerCase().includes(inputValue.toLowerCase())
                  )
                  .map((option) => {
                    const isSelected = selectedValues.includes(option.value);
                    return (
                      <CommandItem
                        key={option.value}
                        onSelect={() => handleSelect(option)}
                        className={cn(
                          "flex items-center gap-2 text-sm",
                          isSelected ? "bg-accent" : ""
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                            isSelected
                              ? "bg-primary text-primary-foreground"
                              : "opacity-50"
                          )}
                        >
                          {isSelected && <span>✓</span>}
                        </div>
                        <span>{option.label}</span>
                      </CommandItem>
                    );
                  })
              ) : (
                <div className="py-2 px-3 text-sm text-muted-foreground">No options available</div>
              )}
            </CommandGroup>
          </div>
        )}
      </div>
    </Command>
  );
};
'use client';

import { useState, useTransition, useCallback } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { useDebouncedCallback } from 'use-debounce';
import { Popover, PopoverContent, PopoverTrigger, PopoverAnchor } from './ui/popover';

interface SuggestionInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  getSuggestions: (query: string) => Promise<string[]>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: string;
}

export function SuggestionInput({
  getSuggestions,
  onChange,
  value,
  className,
  ...props
}: SuggestionInputProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);


  const debounced = useDebouncedCallback((val: string) => {
    if (!val) {
      setSuggestions([]);
      setIsPopoverOpen(false);
      return;
    }
    startTransition(async () => {
      const result = await getSuggestions(val);
      setSuggestions(result);
      if (result.length > 0) {
        setIsPopoverOpen(true);
      } else {
        setIsPopoverOpen(false);
      }
    });
  }, 300);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e);
    debounced(e.target.value);
  };

  const handleApplySuggestion = (suggestion: string) => {
    // This is a workaround to satisfy the type checker for the onChange event
    const event = {
        target: { value: suggestion },
        currentTarget: { value: suggestion },
    } as React.ChangeEvent<HTMLInputElement>;
    onChange(event);
    setSuggestions([]);
    setIsPopoverOpen(false);
  };

  return (
    <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
        <PopoverAnchor asChild>
            <Input
                {...props}
                value={value}
                onChange={handleInputChange}
                className={cn('pr-24', className)}
                autoComplete="off"
            />
        </PopoverAnchor>
        <PopoverContent className="w-[--radix-popover-trigger-width] p-1">
            <div className="flex flex-col gap-1">
                {isPending && <div className="p-2 text-sm text-muted-foreground">Loading...</div>}
                {!isPending && suggestions.length === 0 && (
                    <div className="p-2 text-sm text-muted-foreground">No suggestions found.</div>
                )}
                {suggestions.map((suggestion) => (
                    <Button
                        key={suggestion}
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="justify-start"
                        onClick={() => handleApplySuggestion(suggestion)}
                    >
                        {suggestion}
                    </Button>
                ))}
            </div>
        </PopoverContent>
    </Popover>
  );
}

'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Slider } from '../ui/slider';
import { Button } from '../ui/button';

const categories = ['City Tour', 'Adventure', 'Cultural', 'Food', 'Nature'];
const languages = ['English', 'Spanish', 'French', 'German'];

export default function TourFilters() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('search', term);
    } else {
      params.delete('search');
    }
    replace(`${pathname}?${params.toString()}`);
  }, 300);

  return (
    <Card className="sticky top-24 shadow-sm">
      <CardHeader>
        <CardTitle className="text-primary font-headline">Filter Tours</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label htmlFor="search" className="font-semibold">Search</Label>
          <Input
            id="search"
            placeholder="e.g., Paris"
            defaultValue={searchParams.get('search')?.toString()}
            onChange={(e) => handleSearch(e.target.value)}
            className="mt-2"
          />
        </div>
        <div>
          <Label className="font-semibold">Category</Label>
          <div className="space-y-2 mt-2">
            {categories.map(category => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox id={category} />
                <Label htmlFor={category} className="font-normal text-muted-foreground">{category}</Label>
              </div>
            ))}
          </div>
        </div>
        <div>
          <Label className="font-semibold">Rating</Label>
           <Slider
            defaultValue={[4]}
            max={5}
            step={0.5}
            className="mt-4"
          />
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>1</span>
            <span>5</span>
          </div>
        </div>
        <div>
          <Label className="font-semibold">Language</Label>
          <div className="space-y-2 mt-2">
            {languages.map(lang => (
              <div key={lang} className="flex items-center space-x-2">
                <Checkbox id={lang} />
                <Label htmlFor={lang} className="font-normal text-muted-foreground">{lang}</Label>
              </div>
            ))}
          </div>
        </div>
        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Apply Filters</Button>
      </CardContent>
    </Card>
  );
}

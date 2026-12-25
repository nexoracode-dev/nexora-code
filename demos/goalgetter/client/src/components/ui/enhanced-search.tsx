import { useState, useEffect, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  X, 
  Calendar as CalendarIcon, 
  SortAsc, 
  SortDesc,
  RotateCcw 
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { DateRange } from 'react-day-picker';
import { useTranslation } from '@/hooks/useLanguage';

export interface FilterOption {
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

export interface SortOption {
  key: string;
  label: string;
  direction: 'asc' | 'desc';
}

export interface SearchFilters {
  searchQuery: string;
  filters: Record<string, string>;
  dateRange?: DateRange;
  sortBy?: string;
  sortDirection: 'asc' | 'desc';
}

interface EnhancedSearchProps {
  placeholder?: string;
  filterOptions?: FilterOption[];
  sortOptions?: SortOption[];
  enableDateFilter?: boolean;
  dateFilterLabel?: string;
  onFiltersChange: (filters: SearchFilters) => void;
  defaultFilters?: Partial<SearchFilters>;
}

export function EnhancedSearch({
  placeholder = "Search...",
  filterOptions = [],
  sortOptions = [],
  enableDateFilter = false,
  dateFilterLabel = "Date Range",
  onFiltersChange,
  defaultFilters = {}
}: EnhancedSearchProps) {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState(defaultFilters.searchQuery || '');
  const [filters, setFilters] = useState<Record<string, string>>(defaultFilters.filters || {});
  const [dateRange, setDateRange] = useState<DateRange | undefined>(defaultFilters.dateRange);
  const [sortBy, setSortBy] = useState<string | undefined>(defaultFilters.sortBy);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>(defaultFilters.sortDirection || 'asc');
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);

  // Debounced search to avoid excessive API calls
  const debounceSearch = useCallback(
    (value: string) => {
      const timer = setTimeout(() => {
        handleFiltersChange({ searchQuery: value });
      }, 300);
      return () => clearTimeout(timer);
    },
    [filters, dateRange, sortBy, sortDirection]
  );

  useEffect(() => {
    const cleanup = debounceSearch(searchQuery);
    return cleanup;
  }, [searchQuery, debounceSearch]);

  const handleFiltersChange = useCallback(
    (updates: Partial<SearchFilters>) => {
      const newFilters = {
        searchQuery,
        filters,
        dateRange,
        sortBy,
        sortDirection,
        ...updates
      };
      onFiltersChange(newFilters);
    },
    [searchQuery, filters, dateRange, sortBy, sortDirection, onFiltersChange]
  );

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    if (value === 'all' || value === '') {
      delete newFilters[key];
    }
    setFilters(newFilters);
    handleFiltersChange({ filters: newFilters });
  };

  const handleDateRangeChange = (range: DateRange | undefined) => {
    setDateRange(range);
    handleFiltersChange({ dateRange: range });
  };

  const handleSortChange = (newSortBy: string) => {
    let newDirection: 'asc' | 'desc' = 'asc';
    
    // If same field, toggle direction
    if (sortBy === newSortBy) {
      newDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    }
    
    setSortBy(newSortBy);
    setSortDirection(newDirection);
    handleFiltersChange({ sortBy: newSortBy, sortDirection: newDirection });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilters({});
    setDateRange(undefined);
    setSortBy(undefined);
    setSortDirection('asc');
    handleFiltersChange({
      searchQuery: '',
      filters: {},
      dateRange: undefined,
      sortBy: undefined,
      sortDirection: 'asc'
    });
  };

  const hasActiveFilters = searchQuery || Object.keys(filters).length > 0 || dateRange?.from || sortBy;
  const activeFilterCount = Object.keys(filters).length + 
    (dateRange?.from ? 1 : 0) + 
    (sortBy ? 1 : 0);

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={placeholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-enhanced-search"
          />
        </div>

        {/* Filter Toggle */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFilterExpanded(!isFilterExpanded)}
            className="flex items-center gap-2"
            data-testid="button-toggle-filters"
          >
            <Filter className="h-4 w-4" />
            {t('filters.filters' as any) || 'Filters'}
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="ml-1">
                {activeFilterCount}
              </Badge>
            )}
          </Button>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="flex items-center gap-1 text-muted-foreground"
              data-testid="button-reset-filters"
            >
              <RotateCcw className="h-4 w-4" />
              {t('actions.reset' as any) || 'Reset'}
            </Button>
          )}
        </div>

        {/* Expanded Filters */}
        {isFilterExpanded && (
          <div className="space-y-4 border-t pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Filter Options */}
              {filterOptions.map((option) => (
                <div key={option.key} className="space-y-2">
                  <Label className="text-sm font-medium">{option.label}</Label>
                  <Select
                    value={filters[option.key] || 'all'}
                    onValueChange={(value) => handleFilterChange(option.key, value)}
                  >
                    <SelectTrigger data-testid={`select-${option.key}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t('filters.all')}</SelectItem>
                      {option.options.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}

              {/* Date Range Filter */}
              {enableDateFilter && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium">{dateFilterLabel}</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !dateRange?.from && "text-muted-foreground"
                        )}
                        data-testid="button-date-range"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange?.from ? (
                          dateRange?.to ? (
                            <>
                              {format(dateRange.from, "MMM d, yyyy")} -{" "}
                              {format(dateRange.to, "MMM d, yyyy")}
                            </>
                          ) : (
                            format(dateRange.from, "MMM d, yyyy")
                          )
                        ) : (
                          t('filters.selectDateRange' as any) || 'Select date range'
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={dateRange?.from}
                        selected={dateRange}
                        onSelect={handleDateRangeChange}
                        numberOfMonths={2}
                      />
                      {dateRange?.from && (
                        <div className="p-3 border-t">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDateRangeChange(undefined)}
                            className="w-full"
                          >
                            {t('actions.clearDates' as any) || 'Clear dates'}
                          </Button>
                        </div>
                      )}
                    </PopoverContent>
                  </Popover>
                </div>
              )}

              {/* Sort Options */}
              {sortOptions.length > 0 && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Sort By</Label>
                  <div className="flex gap-2">
                    <Select
                      value={sortBy || ''}
                      onValueChange={handleSortChange}
                    >
                      <SelectTrigger className="flex-1" data-testid="select-sort-by">
                        <SelectValue placeholder={t('sort.sortBy' as any) || 'Sort by...'} />
                      </SelectTrigger>
                      <SelectContent>
                        {sortOptions.map((option) => (
                          <SelectItem key={option.key} value={option.key}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    {sortBy && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSortChange(sortBy)}
                        className="px-3"
                        data-testid="button-sort-direction"
                      >
                        {sortDirection === 'asc' ? (
                          <SortAsc className="h-4 w-4" />
                        ) : (
                          <SortDesc className="h-4 w-4" />
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Active Filters Display */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 pt-2 border-t">
                {searchQuery && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    Search: "{searchQuery}"
                    <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                  </Badge>
                )}
                
                {Object.entries(filters).map(([key, value]) => {
                  const option = filterOptions.find(opt => opt.key === key);
                  const valueLabel = option?.options.find(opt => opt.value === value)?.label || value;
                  return (
                    <Badge key={key} variant="secondary" className="flex items-center gap-1">
                      {option?.label}: {valueLabel}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => handleFilterChange(key, '')} />
                    </Badge>
                  );
                })}
                
                {dateRange?.from && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    {dateRange.to 
                      ? `${format(dateRange.from, "MMM d")} - ${format(dateRange.to, "MMM d")}`
                      : format(dateRange.from, "MMM d, yyyy")
                    }
                    <X className="h-3 w-3 cursor-pointer" onClick={() => handleDateRangeChange(undefined)} />
                  </Badge>
                )}
                
                {sortBy && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    Sort: {sortOptions.find(opt => opt.key === sortBy)?.label} ({sortDirection})
                    <X className="h-3 w-3 cursor-pointer" onClick={() => {
                      setSortBy(undefined);
                      handleFiltersChange({ sortBy: undefined });
                    }} />
                  </Badge>
                )}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
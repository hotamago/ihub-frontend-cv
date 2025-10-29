import type { Component } from "vue";

export interface FilterOption {
  value: string;
  label: string;
}

export interface CustomFilter {
  key: string;
  label: string;
  type: "checkbox" | "select" | "custom";
  options: FilterOption[];
  component?: Component;
  filterFunction?: (
    item: any,
    value: string | string[] | number | boolean
  ) => boolean;
}

export const useListPortsFilters = () => {
  /**
   * Create a checkbox filter
   */
  const createCheckboxFilter = (
    key: string,
    label: string,
    options: FilterOption[],
    filterFunction?: (item: any, value: string[]) => boolean
  ): CustomFilter => ({
    key,
    label,
    type: "checkbox",
    options,
    filterFunction: filterFunction
      ? (item, value) => filterFunction(item, value as string[])
      : undefined,
  });

  /**
   * Create a select filter
   */
  const createSelectFilter = (
    key: string,
    label: string,
    options: FilterOption[],
    filterFunction?: (item: any, value: string) => boolean
  ): CustomFilter => ({
    key,
    label,
    type: "select",
    options,
    filterFunction: filterFunction
      ? (item, value) => filterFunction(item, value as string)
      : undefined,
  });

  /**
   * Create a custom filter with a Vue component
   */
  const createCustomFilter = (
    key: string,
    label: string,
    component: Component,
    options: FilterOption[],
    filterFunction?: (item: any, value: any) => boolean
  ): CustomFilter => ({
    key,
    label,
    type: "custom",
    options,
    component,
    filterFunction,
  });

  /**
   * Create location filter
   */
  const createLocationFilter = (options: FilterOption[]): CustomFilter =>
    createCheckboxFilter("location", "Location", options, (item, values) => {
      return values.some(
        (location) => item.location.toLowerCase() === location.toLowerCase()
      );
    });

  /**
   * Create university filter
   */
  const createUniversityFilter = (options: FilterOption[]): CustomFilter =>
    createSelectFilter("university", "University", options, (item, value) => {
      return item.university === value;
    });

  /**
   * Create club filter
   */
  const createClubFilter = (options: FilterOption[]): CustomFilter =>
    createSelectFilter("club", "Club", options, (item, value) => {
      return item.club === value;
    });

  /**
   * Create time filter
   */
  const createTimeFilter = (): CustomFilter =>
    createSelectFilter(
      "time",
      "Time",
      [
        { value: "upcoming", label: "Upcoming" },
        { value: "during", label: "During" },
        { value: "past", label: "Past" },
      ],
      (item, value) => {
        return item.status === value;
      }
    );

  /**
   * Create tag filter
   */
  const createTagFilter = (options: FilterOption[]): CustomFilter =>
    createCheckboxFilter("tags", "Tags", options, (item, values) => {
      if (!item.tags) return false;
      return values.some((tag) =>
        item.tags.some(
          (itemTag: any) => itemTag.label.toLowerCase() === tag.toLowerCase()
        )
      );
    });

  /**
   * Create author filter
   */
  const createAuthorFilter = (options: FilterOption[]): CustomFilter =>
    createSelectFilter("author", "Author", options, (item, value) => {
      return item.author === value;
    });

  /**
   * Create year filter
   */
  const createYearFilter = (options: FilterOption[]): CustomFilter =>
    createSelectFilter("year", "Year", options, (item, value) => {
      if (!item.date) return false;
      const year = new Date(item.date).getFullYear().toString();
      return year === value;
    });

  /**
   * Create category filter
   */
  const createCategoryFilter = (options: FilterOption[]): CustomFilter =>
    createSelectFilter("category", "Category", options, (item, value) => {
      return item.category === value;
    });

  /**
   * Create status filter
   */
  const createStatusFilter = (options: FilterOption[]): CustomFilter =>
    createSelectFilter("status", "Status", options, (item, value) => {
      return item.status === value;
    });

  /**
   * Generate filter options from items
   */
  const generateOptionsFromItems = (
    items: any[],
    key: string,
    labelKey?: string
  ): FilterOption[] => {
    const uniqueValues = new Set<string>();
    const options: FilterOption[] = [];

    items.forEach((item) => {
      const value = item[key];
      if (value && !uniqueValues.has(value)) {
        uniqueValues.add(value);
        options.push({
          value,
          label: labelKey ? item[labelKey] || value : value,
        });
      }
    });

    return options.sort((a, b) => a.label.localeCompare(b.label));
  };

  /**
   * Generate year options from items with date field
   */
  const generateYearOptionsFromItems = (
    items: any[],
    dateKey: string = "date"
  ): FilterOption[] => {
    const uniqueYears = new Set<string>();
    const options: FilterOption[] = [];

    items.forEach((item) => {
      if (item[dateKey]) {
        const year = new Date(item[dateKey]).getFullYear().toString();
        if (!uniqueYears.has(year)) {
          uniqueYears.add(year);
          options.push({
            value: year,
            label: year,
          });
        }
      }
    });

    return options.sort((a, b) => b.value.localeCompare(a.value)); // Sort descending
  };

  /**
   * Generate tag options from items
   */
  const generateTagOptionsFromItems = (
    items: any[],
    tagsKey: string = "tags"
  ): FilterOption[] => {
    const uniqueTags = new Set<string>();
    const options: FilterOption[] = [];

    items.forEach((item) => {
      if (item[tagsKey] && Array.isArray(item[tagsKey])) {
        item[tagsKey].forEach((tag: any) => {
          const tagLabel = typeof tag === "string" ? tag : tag.label;
          if (tagLabel && !uniqueTags.has(tagLabel)) {
            uniqueTags.add(tagLabel);
            options.push({
              value: tagLabel,
              label: tagLabel,
            });
          }
        });
      }
    });

    return options.sort((a, b) => a.label.localeCompare(b.label));
  };

  return {
    // Filter creators
    createCheckboxFilter,
    createSelectFilter,
    createCustomFilter,
    createLocationFilter,
    createUniversityFilter,
    createClubFilter,
    createTimeFilter,
    createTagFilter,
    createAuthorFilter,
    createYearFilter,
    createCategoryFilter,
    createStatusFilter,

    // Option generators
    generateOptionsFromItems,
    generateYearOptionsFromItems,
    generateTagOptionsFromItems,
  };
};

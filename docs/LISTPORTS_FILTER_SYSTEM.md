# ListPorts Filter System Documentation

## Overview

The ListPorts component has been updated with a new general filter system that allows you to create custom filters using lambda functions. This system provides more flexibility and reusability compared to the previous hardcoded filter approach.

## Key Features

- **Custom Filter Functions**: Use lambda functions to define custom filtering logic
- **Multiple Filter Types**: Support for checkbox, select, and custom component filters
- **Dynamic Options**: Generate filter options from your data automatically
- **Backward Compatibility**: Legacy filters still work alongside new custom filters
- **Type Safety**: Full TypeScript support with proper type checking

## Basic Usage

### 1. Import the Filter Composable

```typescript
import { useListPortsFilters } from "~/composables/useListPortsFilters";

const {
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
  generateOptionsFromItems,
  generateYearOptionsFromItems,
  generateTagOptionsFromItems,
} = useListPortsFilters();
```

### 2. Create Custom Filters

```typescript
// Generate options from your data
const locationOptions = generateOptionsFromItems(items, "location");
const universityOptions = generateOptionsFromItems(items, "university");

// Create filters
const customFilters = computed(() => [
  createLocationFilter(locationOptions),
  createUniversityFilter(universityOptions),
  createTimeFilter(),
]);
```

### 3. Use in ListPorts Component

```vue
<template>
  <ListPorts
    :items="items"
    :custom-filters="customFilters"
    @filter-change="handleFilterChange"
  />
</template>
```

## Filter Types

### 1. Checkbox Filter

```typescript
const tagFilter = createCheckboxFilter(
  "tags", // key
  "Tags", // label
  tagOptions, // options
  (item, values) => {
    // Custom filter logic
    return values.some((tag) =>
      item.tags.some((itemTag) => itemTag.label === tag)
    );
  }
);
```

### 2. Select Filter

```typescript
const categoryFilter = createSelectFilter(
  "category", // key
  "Category", // label
  categoryOptions, // options
  (item, value) => {
    // Custom filter logic
    return item.category === value;
  }
);
```

### 3. Custom Component Filter

```typescript
const customFilter = createCustomFilter(
  "custom", // key
  "Custom Filter", // label
  MyCustomComponent, // Vue component
  options, // options
  (item, value) => {
    // Custom filter logic
    return item.someProperty === value;
  }
);
```

## Pre-built Filter Creators

### Location Filter

```typescript
const locationFilter = createLocationFilter(locationOptions);
// Automatically filters by item.location
```

### University Filter

```typescript
const universityFilter = createUniversityFilter(universityOptions);
// Automatically filters by item.university
```

### Club Filter

```typescript
const clubFilter = createClubFilter(clubOptions);
// Automatically filters by item.club
```

### Time Filter

```typescript
const timeFilter = createTimeFilter();
// Automatically filters by item.status (upcoming, during, past)
```

### Tag Filter

```typescript
const tagFilter = createTagFilter(tagOptions);
// Automatically filters by item.tags array
```

### Author Filter

```typescript
const authorFilter = createAuthorFilter(authorOptions);
// Automatically filters by item.author
```

### Year Filter

```typescript
const yearFilter = createYearFilter(yearOptions);
// Automatically filters by item.date year
```

## Option Generators

### Generate Options from Items

```typescript
const locationOptions = generateOptionsFromItems(items, "location");
// Extracts unique location values from items
```

### Generate Year Options

```typescript
const yearOptions = generateYearOptionsFromItems(items, "date");
// Extracts unique years from date fields
```

### Generate Tag Options

```typescript
const tagOptions = generateTagOptionsFromItems(items, "tags");
// Extracts unique tags from items with tags array
```

## Complete Example

```vue
<template>
  <ListPorts
    :title="'My Items'"
    :items="items"
    :custom-filters="customFilters"
    :show-sidebar="true"
    :show-search="true"
    :show-pagination="true"
    @filter-change="handleFilterChange"
    @search="handleSearch"
    @item-click="handleItemClick"
  />
</template>

<script setup lang="ts">
import { useListPortsFilters } from "~/composables/useListPortsFilters";

interface MyItem {
  id: string;
  title: string;
  description: string;
  location: string;
  category: string;
  tags: string[];
  date: string;
  status: "upcoming" | "during" | "past";
}

const {
  createLocationFilter,
  createSelectFilter,
  createCheckboxFilter,
  createTimeFilter,
  generateOptionsFromItems,
  generateTagOptionsFromItems,
} = useListPortsFilters();

const items = ref<MyItem[]>([]);

// Generate filter options from data
const customFilters = computed(() => {
  const locationOptions = generateOptionsFromItems(items.value, "location");
  const categoryOptions = generateOptionsFromItems(items.value, "category");
  const tagOptions = generateTagOptionsFromItems(items.value, "tags");

  return [
    createLocationFilter(locationOptions),
    createSelectFilter("category", "Category", categoryOptions),
    createCheckboxFilter("tags", "Tags", tagOptions),
    createTimeFilter(),
  ];
});

const handleFilterChange = (filters: Record<string, any>) => {
  console.log("Filters changed:", filters);
  // Handle filter changes
};

const handleSearch = (query: string) => {
  console.log("Search query:", query);
  // Handle search
};

const handleItemClick = (item: MyItem) => {
  console.log("Item clicked:", item);
  // Handle item click
};
</script>
```

## Migration from Legacy Filters

### Before (Legacy)

```vue
<ListPorts
  :location-options="locationOptions"
  :university-options="universityOptions"
  :club-options="clubOptions"
  :show-location-filter="true"
  :show-university-filter="true"
  :show-clubs-filter="true"
/>
```

### After (New System)

```vue
<ListPorts
  :custom-filters="customFilters"
  :show-location-filter="false"  // Disable legacy filters
  :show-university-filter="false"
  :show-clubs-filter="false"
/>
```

## Advanced Usage

### Custom Filter Function with Complex Logic

```typescript
const advancedFilter = createCheckboxFilter(
  "advanced",
  "Advanced Filter",
  options,
  (item, values) => {
    // Complex filtering logic
    return values.some((value) => {
      switch (value) {
        case "featured":
          return item.isFeatured;
        case "recent":
          return (
            new Date(item.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
          );
        case "popular":
          return item.views > 1000;
        default:
          return false;
      }
    });
  }
);
```

### Dynamic Filter Options

```typescript
const dynamicFilters = computed(() => {
  // Generate options based on current data
  const activeCategories = items.value
    .filter((item) => item.status === "active")
    .map((item) => item.category);

  const categoryOptions = [...new Set(activeCategories)].map((cat) => ({
    value: cat,
    label: cat,
  }));

  return [createSelectFilter("category", "Active Categories", categoryOptions)];
});
```

## Best Practices

1. **Use Computed Properties**: Always use computed properties for filter options to ensure they update when data changes
2. **Type Safety**: Define proper TypeScript interfaces for your items
3. **Performance**: Use efficient filter functions, especially for large datasets
4. **Reusability**: Create reusable filter configurations for similar use cases
5. **Backward Compatibility**: Keep legacy filters disabled when using custom filters

## Troubleshooting

### Filter Not Working

- Check that the filter key matches the property name in your items
- Ensure the filter function returns a boolean value
- Verify that the filter options are properly formatted

### Type Errors

- Make sure your item interface includes all properties used in filters
- Use proper type assertions when accessing dynamic properties
- Check that filter function signatures match expected types

### Performance Issues

- Use efficient filter functions
- Consider debouncing filter changes for large datasets
- Use computed properties to cache filter options

# Toast Component Documentation

The improved toast notification system provides a modern, accessible, and feature-rich way to display notifications to users.

## Features

- 🎨 **Modern Design**: Clean, modern UI with smooth animations
- 🌙 **Dark Mode Support**: Automatic dark mode detection and styling
- 📱 **Responsive**: Works perfectly on all screen sizes
- ♿ **Accessible**: Proper ARIA labels and keyboard navigation
- ⚡ **Performance**: Optimized animations and minimal re-renders
- 🔧 **Flexible**: Multiple variants, custom durations, and action buttons
- 📊 **Progress Bars**: Visual progress indication for timed toasts
- 🔄 **Promise Support**: Built-in promise handling for async operations

## Basic Usage

### Simple Toast

```typescript
const toast = useMyToast();

// Basic toast
toast.add({
  message: "This is a simple notification",
});

// Success toast
toast.success("Operation completed successfully!");

// Error toast
toast.error("Something went wrong");

// Warning toast
toast.warning("Please review your input");

// Info toast
toast.info("Here is some information");
```

### Toast with Title

```typescript
toast.add({
  title: "File Upload",
  message: "Your file has been uploaded successfully.",
  variant: "success",
});
```

### Custom Duration

```typescript
toast.add({
  message: "This toast will stay for 10 seconds",
  duration: 10000,
});

// Persistent toast (won't auto-dismiss)
toast.add({
  message: "This toast will stay until closed",
  duration: 0,
});
```

## Action Buttons

Add interactive buttons to your toasts:

```typescript
toast.add({
  title: "Item Deleted",
  message: "The item has been moved to trash.",
  variant: "info",
  actions: [
    { key: "undo", label: "Undo", variant: "primary" },
    { key: "dismiss", label: "Dismiss" },
  ],
  onAction: (actionKey) => {
    if (actionKey === "undo") {
      // Handle undo action
      toast.success("Item restored!");
    }
  },
});
```

## Promise-based Toasts

Handle async operations with automatic loading states:

```typescript
// Simple promise toast
await toast.promise(fetchData(), {
  loading: "Loading data...",
  success: "Data loaded successfully!",
  error: "Failed to load data",
});

// With dynamic messages
await toast.promise(saveUser(userData), {
  loading: "Saving user...",
  success: (data) => `User ${data.name} saved successfully!`,
  error: (error) => `Save failed: ${error.message}`,
});
```

## Toast Variants

| Variant   | Description           | Default Duration | Icon         |
| --------- | --------------------- | ---------------- | ------------ |
| `default` | General notifications | 5s               | Bell         |
| `success` | Successful operations | 3s               | Check Circle |
| `error`   | Error messages        | 8s               | Alert Circle |
| `warning` | Warning messages      | 6s               | Alert        |
| `info`    | Information messages  | 5s               | Information  |

## Configuration Options

### Toast Input Options

```typescript
interface ToastInput {
  variant?: "default" | "success" | "error" | "warning" | "info";
  title?: string;
  message: string;
  duration?: number; // in milliseconds, 0 for persistent
  closable?: boolean; // default: true
  showIcon?: boolean; // default: true
  actions?: ToastAction[];
  onAction?: (actionKey: string) => void;
}
```

### Toast Action Options

```typescript
interface ToastAction {
  key: string;
  label: string;
  variant?: "default" | "primary";
}
```

## API Reference

### useMyToast() Methods

| Method                                 | Description             |
| -------------------------------------- | ----------------------- |
| `add(input)`                           | Add a custom toast      |
| `success(message, options?)`           | Add a success toast     |
| `error(message, options?)`             | Add an error toast      |
| `warning(message, options?)`           | Add a warning toast     |
| `info(message, options?)`              | Add an info toast       |
| `promise(promise, messages, options?)` | Handle async operations |
| `remove(id)`                           | Remove a specific toast |
| `clear()`                              | Remove all toasts       |

### State

| Property | Description                      |
| -------- | -------------------------------- |
| `toasts` | Readonly array of current toasts |

## Styling

The toast component uses CSS custom properties and Tailwind CSS classes. It automatically adapts to your theme and supports:

- Light/Dark mode
- Custom color schemes
- Responsive design
- Smooth animations
- Backdrop blur effects

## Accessibility

- Proper ARIA labels for screen readers
- Keyboard navigation support
- Focus management
- High contrast support
- Screen reader announcements

## Examples

### File Upload Toast

```typescript
toast.add({
  title: "Upload Complete",
  message: "file.pdf has been uploaded successfully",
  variant: "success",
  actions: [
    { key: "view", label: "View File", variant: "primary" },
    { key: "download", label: "Download" },
  ],
  onAction: (actionKey) => {
    if (actionKey === "view") {
      // Open file viewer
    } else if (actionKey === "download") {
      // Download file
    }
  },
});
```

### Form Validation Toast

```typescript
toast.add({
  title: "Validation Error",
  message: "Please check the following fields: email, password",
  variant: "error",
  duration: 0, // Keep until user dismisses
  actions: [{ key: "fix", label: "Fix Issues", variant: "primary" }],
  onAction: (actionKey) => {
    if (actionKey === "fix") {
      // Scroll to form errors
    }
  },
});
```

### Network Status Toast

```typescript
// Show loading state
const loadingId = toast.add({
  message: "Connecting to server...",
  variant: "info",
  duration: 0,
  closable: false,
});

// Update on success
toast.remove(loadingId);
toast.success("Connected successfully!");

// Or update on error
toast.remove(loadingId);
toast.error("Connection failed. Please try again.");
```

## Best Practices

1. **Keep messages concise** - Users should be able to read them quickly
2. **Use appropriate variants** - Match the toast type to the message content
3. **Provide actions when needed** - Give users a way to respond to important notifications
4. **Don't overwhelm users** - Avoid showing too many toasts at once
5. **Use persistent toasts sparingly** - Only for critical information that requires user attention
6. **Test with screen readers** - Ensure your toasts are accessible to all users

## Demo

Visit `/template` to see all toast variants and features in action!

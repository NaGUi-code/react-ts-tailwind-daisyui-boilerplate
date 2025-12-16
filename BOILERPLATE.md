# React + TypeScript + Tailwind + DaisyUI + Router + TanStack Query Boilerplate

A modern, production-ready boilerplate for building scalable React applications with server state management, client-side routing, and beautiful UI components.

## 🚀 Features

- **React 19** - Latest React with Hooks support
- **React Router v6** - Client-side routing and navigation
- **TanStack Query v5** - Powerful server state management
- **TypeScript** - Full type safety
- **Tailwind CSS v4** - Utility-first styling
- **DaisyUI** - Beautiful pre-built components
- **Vite** - Lightning-fast build tool and dev server
- **ESLint** - Code quality and consistency

## 📁 Project Structure

```
src/
├── pages/          # Page components (Home, Users, UserDetail, About)
├── hooks/          # Custom hooks (useUsers, useCreateUser, etc.)
├── components/     # Reusable UI components (add here)
├── lib/            # Utility functions and query client config
├── assets/         # Static assets
├── App.tsx         # Main routing component
├── main.tsx        # Application entry point
└── App.css         # Global styles
```

## 🛠️ Setup & Installation

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. Clone or download this boilerplate
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Key Features & Usage

### React Router Setup

Routing is configured in `src/App.tsx`. Add new routes by:

```tsx
<Route path="/new-page" element={<NewPage />} />
```

### TanStack Query Integration

Query configuration is in `src/lib/queryClient.ts`. Custom hooks are in `src/hooks/`:

```typescript
// Example: Use a query hook
import { useUsers } from "./hooks/useUsers";

function MyComponent() {
  const { data, isLoading, error } = useUsers();
  // ...
}
```

### Creating New Query Hooks

Add API hooks in `src/hooks/`:

```typescript
import { useQuery } from "@tanstack/react-query";

export const useMyData = () => {
  return useQuery({
    queryKey: ["myData"],
    queryFn: async () => {
      const res = await fetch("/api/data");
      return res.json();
    },
  });
};
```

### Styling with Tailwind + DaisyUI

Use Tailwind classes and DaisyUI components:

```tsx
<button className="btn btn-primary">Click me</button>
<div className="card bg-base-100 shadow-xl">
  <div className="card-body">Content</div>
</div>
```

## 📚 Example Pages

### Home (`/`)

Landing page with feature highlights and navigation

### Users (`/users`)

List of users fetched with TanStack Query, demonstrating:

- Data fetching
- Loading states
- Error handling
- Table display

### User Detail (`/users/:id`)

Individual user details page with:

- Dynamic routing
- Conditional queries
- Data display

### About (`/about`)

Documentation about the boilerplate

## 🔌 API Integration

The boilerplate uses JSONPlaceholder as a demo API. Replace the API URLs in `src/hooks/useUsers.ts` with your own API endpoints.

Example:

```typescript
const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch("YOUR_API_URL/users");
  if (!response.ok) throw new Error("Failed to fetch users");
  return response.json();
};
```

## 🎯 Best Practices

1. **Keep components small** - Break large components into smaller, reusable ones
2. **Use custom hooks** - Abstract data fetching into reusable hooks in `src/hooks/`
3. **Type everything** - Leverage TypeScript for type safety
4. **Organize by feature** - As the app grows, organize `pages/` and `components/` by feature
5. **Error handling** - Always handle loading, error, and empty states
6. **Query invalidation** - Use `queryClient.invalidateQueries()` after mutations

## 📦 Dependencies

- `react` - UI library
- `react-dom` - React rendering
- `react-router-dom` - Routing
- `@tanstack/react-query` - Server state management
- `tailwindcss` - Styling framework
- `@tailwindcss/vite` - Vite plugin for Tailwind
- `daisyui` - UI component library
- `typescript` - Type safety

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### Deploy To

- **Vercel** - Connect your repo and auto-deploy
- **Netlify** - Drag and drop `dist/` folder or connect your repo
- **GitHub Pages** - Use GitHub Actions
- **Any static hosting** - Upload the `dist/` folder

## 📖 Learning Resources

- [React Documentation](https://react.dev)
- [React Router Docs](https://reactrouter.com)
- [TanStack Query Docs](https://tanstack.com/query/latest)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [DaisyUI Docs](https://daisyui.com)

## 📄 License

This boilerplate is open source and available under the MIT License.

## 💡 Tips

- Use the React DevTools browser extension to debug component state
- Use TanStack Query DevTools for debugging queries: `import { ReactQueryDevtools } from '@tanstack/react-query-devtools'`
- Check the Network tab to monitor API calls
- Use TypeScript strict mode to catch errors early

---

Happy coding! 🎉

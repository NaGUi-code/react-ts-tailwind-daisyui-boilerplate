import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="w-full min-h-screen bg-base-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-8">
          <h1 className="text-4xl font-bold">About This Boilerplate</h1>

          <div className="prose prose-sm max-w-none">
            <h2>What's Included</h2>
            <ul>
              <li>
                <strong>React 19</strong> - Latest React with Hooks
              </li>
              <li>
                <strong>React Router v6</strong> - Client-side routing
              </li>
              <li>
                <strong>TanStack Query v5</strong> - Server state management
              </li>
              <li>
                <strong>TypeScript</strong> - Type safety
              </li>
              <li>
                <strong>Tailwind CSS</strong> - Utility-first styling
              </li>
              <li>
                <strong>DaisyUI</strong> - Beautiful UI components
              </li>
              <li>
                <strong>Vite</strong> - Lightning-fast build tool
              </li>
            </ul>

            <h2>Project Structure</h2>
            <pre className="bg-base-200 p-4 rounded">
              <code>{`src/
├── pages/          # Route pages
├── hooks/          # Custom hooks (React Query hooks)
├── components/     # Reusable components
├── lib/           # Utility functions & query client
├── App.tsx        # Main routing component
└── main.tsx       # Entry point`}</code>
            </pre>

            <h2>Getting Started</h2>
            <ol>
              <li>
                Install dependencies: <code>npm install</code>
              </li>
              <li>
                Start dev server: <code>npm run dev</code>
              </li>
              <li>
                Build for production: <code>npm run build</code>
              </li>
            </ol>

            <h2>Key Features</h2>
            <p>
              This boilerplate demonstrates best practices for building modern
              React applications with:
            </p>
            <ul>
              <li>Server state management with TanStack Query</li>
              <li>Type-safe API integration</li>
              <li>Responsive design with Tailwind CSS</li>
              <li>Pre-configured routing with React Router</li>
              <li>Example of data fetching, loading, and error states</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

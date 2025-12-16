import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-base-100 to-base-200">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold">React + Router + TanStack Query</h1>
        <p className="text-xl text-base-content/70">
          A modern boilerplate for building scalable React applications
        </p>

        <div className="flex gap-4 justify-center pt-8">
          <Link to="/users" className="btn btn-primary">
            View Users
          </Link>
          <Link to="/about" className="btn btn-outline">
            About
          </Link>
        </div>

        <div className="pt-12 text-left max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Features</h2>
          <ul className="space-y-2 text-base-content/80">
            <li>✓ React Router for client-side routing</li>
            <li>✓ TanStack Query for server state management</li>
            <li>✓ Tailwind CSS for styling</li>
            <li>✓ DaisyUI components</li>
            <li>✓ TypeScript support</li>
            <li>✓ Example API integration with JSONPlaceholder</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

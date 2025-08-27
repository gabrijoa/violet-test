// frontend/src/app/page.tsx
import Home from "./components/Home";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center p-12 bg-gray-50">
      <Home />
    </main>
  );
}
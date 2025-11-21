import { auth, signOut } from "@/auth";
import Link from "next/link";
import DictationApp from "@/components/DictationApp";

export default async function Home() {
  const session = await auth();

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto mb-8 flex justify-end">
        {session ? (
          <div className="flex items-center gap-4">
            <p className="text-sm text-gray-600">Welcome, {session.user.name || session.user.email}!</p>
            <form
              action={async () => {
                "use server";
                await signOut();
              }}
            >
              <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded text-sm transition-colors">
                Sign Out
              </button>
            </form>
          </div>
        ) : (
          <div className="flex gap-4">
            <Link
              href="/login"
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded text-sm transition-colors"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded text-sm transition-colors"
            >
              Register
            </Link>
          </div>
        )}
      </div>

      <DictationApp />
    </main>
  );
}

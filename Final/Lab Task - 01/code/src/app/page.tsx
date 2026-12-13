import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-3xl font-bold">FST Portal</h1>
      <Link href="/registration" className="mt-3 inline-block underline">
        Go to Course Registration
      </Link>
    </main>
  );
}

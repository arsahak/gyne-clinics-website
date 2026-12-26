import PageLayout from "./(page)/layout";

export default function NotFound() {
  return (
    <PageLayout>
      <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-4xl font-semibold">404</h1>
        <p className="mt-3">This page could not be found.</p>
      </main>
    </PageLayout>
  );
}

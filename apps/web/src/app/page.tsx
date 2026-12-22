import { brandTokens } from "@unspent/ui";

export default function Home() {
  return (
    <main
      className="flex flex-1 flex-col items-center justify-center px-6 py-16"
      style={{ backgroundColor: brandTokens.light, color: brandTokens.dark }}
    >
      <p className="text-sm font-medium tracking-wide">Unspent</p>
      <h1 className="mt-3 max-w-md text-center text-3xl font-semibold">
        Didn&apos;t spend it, See it, Save it.
      </h1>
      <p className="mt-4 max-w-md text-center text-base leading-7">
        Project setup is in place. Feature development starts after the product
        requirements are approved.
      </p>
    </main>
  );
}

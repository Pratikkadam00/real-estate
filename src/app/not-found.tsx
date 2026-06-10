import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-4 py-24 sm:px-6">
      <p className="mb-4 text-sm font-semibold text-[#E5E5E5]">404</p>
      <h1 className="text-4xl font-semibold text-foreground md:text-6xl">This page slipped the pipeline.</h1>
      <p className="mt-5 text-lg leading-8 text-muted-foreground">
        The route you requested does not exist, but the operating layer is still intact.
      </p>
      <Button asChild className="mt-8" variant="premium">
        <Link href="/">
          Return home <ArrowRight />
        </Link>
      </Button>
    </section>
  );
}

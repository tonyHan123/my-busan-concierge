  import Image from "next/image";
  import { Button } from "@/components/ui/button";
  import Link from "next/link";

  export default function AccommodationPage() {
    return (
      <article className="grid gap-8 lg:grid-cols-[520px_1fr] items-start">
        <div className="relative overflow-hidden rounded-2xl border shadow-sm">
          <Image
            src="/images/svc-stay.jpg"
            alt="Long-Stay Accommodation Support"
            width={1200}
            height={800}
            className="h-72 w-full object-cover lg:h-full"
            priority
          />
        </div>

        <div>
          <h2 className="text-xl md:text-2xl font-semibold mb-4">
            Long-Stay Accommodation Support
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Partnerships with hotels, residences and serviced apartments. We build
            monthly plans, handle airport pickup and help you settle comfortably.
          </p>

          <ul className="list-disc list-inside space-y-2 text-slate-700 mb-6">
            <li>Hotel · residence · serviced apartment partnerships</li>
            <li>Monthly long-stay plans &amp; airport pickup</li>
            <li>Settlement assistance for comfortable stays</li>
          </ul>

          <div className="flex flex-wrap gap-3">
            <Link href="/#contact">
              <Button className="rounded-2xl">Request a Quote</Button>
            </Link>
            <Link href="/#services">
              <Button variant="secondary" className="rounded-2xl">
                Back to Services
              </Button>
            </Link>
          </div>
        </div>
      </article>
    );
  }

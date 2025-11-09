import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function MedicalPage() {
  return (
    <article className="grid gap-8 lg:grid-cols-[520px_1fr] items-start">
      <div className="relative overflow-hidden rounded-2xl border shadow-sm">
        <Image
          src="/images/svc-medical.jpg"
          alt="Medical / K-beauty Tours"
          width={1200}
          height={800}
          className="h-72 w-full object-cover lg:h-full"
          priority
        />
      </div>

      <div>
        <h2 className="text-xl md:text-2xl font-semibold mb-4">
          Medical / K-beauty Tours
        </h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          From hospital reservations and executive check-ups to aesthetic care,
          our bilingual team secures appointments, manages interpretation, and
          coordinates transportation—all with strict privacy.
        </p>

        <ul className="list-disc list-inside space-y-2 text-slate-700 mb-6">
          <li>A. Hospital reservations &amp; check-ups</li>
          <li>B. Medical interpretation (Seoul · Busan)</li>
          <li>C. Aesthetic, beauty &amp; massage coordination</li>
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

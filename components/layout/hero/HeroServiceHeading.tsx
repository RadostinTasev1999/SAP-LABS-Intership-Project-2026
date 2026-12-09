'use client'
import { useServiceContext } from '@/lib/context/ServiceSectionContext';

export default function HeroServiceHeading() {
  // Get Heading

    const { serviceInfo } = useServiceContext()

  // const heading = serviceInfo.heading;
  const heading = serviceInfo.serviceIntro.heading

  return (
    <h2 className="text-3xl font-bold leading-tight text-slate-900">
      {heading}
    </h2>
  );
}

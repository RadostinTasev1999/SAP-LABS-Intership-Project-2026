import { useServiceContext } from "@/lib/context/ServiceSectionContext";


export default function HeroServiceDescription() {

  const { serviceInfo } = useServiceContext();

  const description = serviceInfo.serviceIntro.description

  return (
    <div className="space-y-5 text-base leading-7 text-slate-700">
      {description.map((el) => (
        <p key={el.id}>{el.text}</p>
      ))}
    </div>
  );
}

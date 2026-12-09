import HeroServiceButton from "./HeroServiceButton";
import HeroServiceDescription from "./HeroServiceDescription";
import HeroServiceHeading from "./HeroServiceHeading";


export default function HeroServiceLeft() {
  return (
    <div className="md:col-span-1 lg:col-span-6 flex flex-col gap-6">
      <HeroServiceHeading />
      {/*  */}
      <HeroServiceDescription />
      {/* Additional information link */}
      <HeroServiceButton />
    </div>
  );
}

import type { Metadata } from "next";
import MixLab from "@/components/MixLab";
import { Checker, Flower, Star } from "@/components/Decor";

export const metadata: Metadata = {
  title: "Mix Lab",
  description:
    "Build your dream Pink Sugar drink — pick a base, flavors, milk, cloud topper and cereal crunch, or hit Surprise me.",
};

export default function MixPage() {
  return (
    <>
      <section className="menu-hero">
        <div className="container menu-hero__inner">
          <Star size={34} className="float-a" style={{ position: "absolute", top: 8, right: "12%" }} />
          <Flower size={72} className="menu-hero__flower" />
          <p className="eyebrow">Mix Lab</p>
          <h1 className="display">Build your dream drink.</h1>
          <p className="lede">
            Pick and choose, or hit <strong>Surprise me</strong> and let the cup decide. Every ingredient here
            has been on a Pink Sugar menu.
          </p>
        </div>
        <Checker />
      </section>
      <div className="container mix-wrap">
        <MixLab />
      </div>
    </>
  );
}

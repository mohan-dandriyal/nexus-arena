import PageIntro from "@/components/sections/shared/PageIntro";
import MenuBrowser from "@/components/sections/menu/MenuBrowser";
import GamingCombos from "@/components/sections/menu/GamingCombos";
import { CafeMenuData } from "@/types/template.type";
import "./menu.css";

export const metadata = CafeMenuData.metadata;

export default function MenuPage() {
  return <div className="shell inner-page">
    <PageIntro {...CafeMenuData.banner}/>
    <MenuBrowser/>
    <GamingCombos/>
  </div>;
}

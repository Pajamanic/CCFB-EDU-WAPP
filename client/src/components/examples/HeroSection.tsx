import HeroSection from "../HeroSection";

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onSearch={(q) => console.log("Search:", q)}
      onExploreRecipes={() => console.log("Navigate to recipes")}
      onFindResources={() => console.log("Navigate to resources")}
    />
  );
}

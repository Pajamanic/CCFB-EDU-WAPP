import ResourceCard from "../ResourceCard";

export default function ResourceCardExample() {
  // todo: remove mock functionality
  const mockResource = {
    id: "1",
    name: "West Chester Food Cupboard",
    type: "food-pantry" as const,
    address: "123 Main Street",
    city: "West Chester",
    phone: "(610) 555-0123",
    hours: "Mon-Fri 9am-5pm, Sat 10am-2pm",
    distance: "2.3 mi",
  };

  return (
    <div className="max-w-sm">
      <ResourceCard 
        resource={mockResource}
        onClick={() => console.log("Resource clicked:", mockResource.id)}
      />
    </div>
  );
}

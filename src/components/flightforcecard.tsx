type FlightForceCardProps = {
    title: string;
    description: string;
};

export default function FlightForceCard({
    title,
    description,
}: FlightForceCardProps) {
  return (
    <div className="border rounded-lg p-6">
      <h3 className="text-2xl font-bold">
        {title}
      </h3>

      <p className="mt-3">
        {description}
      </p>
    </div>
  );
}
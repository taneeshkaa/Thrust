type ManufacturerCardProps = {
    name : string;
}

export default function ManufacturerCard({
    name,
}: ManufacturerCardProps){
    return (
    <div className="border rounded-lg p-6 text-center">
      <h3 className="text-xl font-bold">
        {name}
      </h3>
    </div>
    );
}
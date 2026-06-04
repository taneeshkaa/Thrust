type AircraftCardProps = {
    name: string;
    manufacturer: string;
};

export default function AircraftCard({
    name, 
    manufacturer,
}: AircraftCardProps){
    return (
        <div className="border rounded-lg p-4">
            <h3 className="text-xl font-bold">{name}</h3>
            <p className="mt-2">{manufacturer}</p>
        </div>
    )
}
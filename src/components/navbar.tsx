export default function navbar(){
    return (
        <nav className="flex justify-between items-center px-8 py-4 border-b">
            <h2 className="text-2xl font-bold">
            Thrust
            </h2>

            <div className="flex gap-6">
                <a href="#">Aircraft</a>
                <a href="#">Manufacturers</a>
                <a href="#">Compare</a>
            </div>
        </nav>
    );
}
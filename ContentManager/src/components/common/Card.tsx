interface CardProps {
    title: string;
    icon: React.ReactElement;
    data: string;
    trend: string;
    duration: string;
}


export function Card({ title, icon, data, trend, duration }: CardProps){
    return (
        <div className="grid gap-2 w-48 bg-white shadow-2xl p-6 rounded-2xl hover:scale-105 transition-transform duration-300">
            <div className="flex items-center gap-4">
                 <span className="bg-blue-100 p-1 rounded-full">{icon}</span>
                <p className="text-sm">{title}</p>
               
            </div>
            <div className="flex items-center justify-center gap-2 text-2xl">
            <h2 className="text-xl font-bold items-center">{data}</h2>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-green-500 text-sm">{trend}</span>
                <span className="text-gray-500 text-sm">{duration}</span>
            </div>
        </div>
    )
}
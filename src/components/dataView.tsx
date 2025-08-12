import type { ReactNode } from "react";

type DataViewProps = {
    id: string;
    title: string;
    url: string;
    rate: ReactNode;
    price: string;
    icon: ReactNode;
}

export default function DataView({dataTable} : {dataTable: DataViewProps[]}) {
    return (
        <div className="w-full h-fit">
            <h1 className="text-lg">Data View</h1>
            <p className="text-md mb-2">Este projeto é um exemplo de um data view com React e Vite. By Oliver Oliveira</p>
            <div className="w-full flex flex-col">
                {dataTable.map((item, i) => (
                    <div key={item.id} className={`${i !== (dataTable.length - 1) && 'border-b border-gray-200'} flex items-center justify-between p-4 hover:shadow-lg transition`}>
                        <div className="flex items-center justify-between gap-4">
                            <img src={item.url} alt={item.title} className="w-40 h-24 rounded-lg" />
                            <div>
                                <h2 className="text-2xl">{item.title}</h2>
                                {item.rate}
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-2">
                            <p className="text-lg font-bold text-gray-600">{item.price}</p>
                            <div className="text-2xl">{item.icon}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
import {beritalist} from "@/data/berita";
import Link from "next/link";
export default function Berita() {
    return (
        <div className="bg-gray-100 h-223">

        <div className="h-50 bg-sky-300 w-full mb-20 shadow-xs">
            <h1 className="text-center text-4xl font-bold py-20 text-white">Berita Gorengan Vtuber</h1>
        </div>
<div className="flex w-390 space-x-10 mx-auto">
        {beritalist.map((berita) => (
            <div key={berita.id} className=" bg-white rounded-2xl p-2 shadow-xl hover:bg-sky-300 hover:text-white transition-colors duration-200">
                <img  src={berita.imagePath} className="w-90 rounded-2xl"/>
                <Link className="font-bold" href={"/berita/"+berita.id}><h3>{berita.nama}</h3></Link>
                <div>{berita.isi}</div>
            </div>
        ))}
        </div>
        </div>
    )
}
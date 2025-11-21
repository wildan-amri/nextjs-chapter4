import { beritalist } from "@/data/berita";
type Props = Promise<{
    id: string
}>;
export default async function DetailBerita({params}: {params: Props}) {
    const {id} = await params;

    const berita = beritalist.find((b) => b.id === id);
    return (
        <>
        <img src="" alt="" />
        <div className="bg-amber-300 font-bold">
         {berita?.nama}
        </div>
        isi: {berita?.isi}
        </>
    )
}
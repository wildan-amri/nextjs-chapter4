import Sidebar from "@/components/sidebar";
import Link from "next/link";
export default function Home() {
  return (
    <Sidebar title="halaman utama">
      <div className="bg-[url('/gambar3.jpg')] flex h-60 ">
      <div className="font-bold text-2xl md:mt-10 mt-30 mx-auto">selamat datang di page saya</div>
      </div>
      <div className="md:flex col-auto space-y-20 content-center">
      <div className="md:w-1/3 p-4 mx-auto">
        <img src="/gambar3.jpg" alt="" className="rounded-md mb-4" />
        <h2 className="text-2xl font-bold">selamat datang di berita blalabla lbalbal bl lblablablal </h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus, quo soluta officiis veniam nemo, hic, minima qui corrupti sequi voluptates maiores dolores magni consequatur. Id eaque, hic, totam est at quo ipsa mollitia, nostrum a accusamus minima! Magnam dolore facilis expedita distinctio consectetur eum, ullam perspiciatis cum facere ea eveniet maxime excepturi repellendus rem voluptatum. 
           repellat sunt omnis fuga doloremque nemo reiciendis amet delectus ipsum, ut temporibus debitis asperiores!</p>
           <Link href="/detailberita" className="float-right p-2 bg-blue-400 rounded-md text-white">Read more</Link>
      </div>
      <div className="w-1/3 p-4 mx-auto">
        <img src="/gambar3.jpg" alt="" className="rounded-md mb-4" />
        <h2 className="text-2xl">selamat datang di berita blalabla lbalbal bl lblablablal </h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus, quo soluta officiis veniam nemo, hic, minima qui corrupti sequi voluptates maiores dolores magni consequatur. Id eaque, hic, totam est at quo ipsa mollitia, nostrum a accusamus minima! Magnam dolore facilis expedita distinctio consectetur eum, ullam perspiciatis cum facere ea eveniet maxime excepturi repellendus rem voluptatum. 
           repellat sunt omnis fuga doloremque nemo reiciendis amet delectus ipsum, ut temporibus debitis asperiores!</p>
            <Link href="/detailberita" className="float-right p-2 bg-blue-400 rounded-md text-white">Read more</Link>
      </div>
      <div className="w-1/3 p-4 mx-auto">
        <img src="/gambar3.jpg" alt="" className="rounded-md mb-4" />
        <h2 className="text-2xl">selamat datang di berita blalabla lbalbal bl lblablablal </h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus, quo soluta officiis veniam nemo, hic, minima qui corrupti sequi voluptates maiores dolores magni consequatur. Id eaque, hic, totam est at quo ipsa mollitia, nostrum a accusamus minima! Magnam dolore facilis expedita distinctio consectetur eum, ullam perspiciatis cum facere ea eveniet maxime excepturi repellendus rem voluptatum. 
           repellat sunt omnis fuga doloremque nemo reiciendis amet delectus ipsum, ut temporibus debitis asperiores!</p>
            <Link href="/detailberita" className="float-right p-2 bg-blue-400 rounded-md text-white">Read more</Link>
      </div>
      </div>
   </Sidebar>
  )
}
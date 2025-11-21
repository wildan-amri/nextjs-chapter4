
import Sidebar from "@/components/sidebar"
export default function Profil() {
    return (
        <>
        <Sidebar title="halaman berita">
           <div className="bg-[url('/banner.png')] w-full md:h-80 h-40 flex bg-cover bg-center">
           </div>
           <div className="bg-white md:h-70 h-40">
          <div className="bg-[url('/suisei2.jpg')] md:w-80 md:h-80 w-35 h-35 bg-center bg-cover absolute rounded-full border-white md:border-10 border-5 md:left-50
          shadow-2xl md:top-60 top-40 left-10">
          </div>
          <div className="md:pl-140 pl-47">
            <h1 className=" md:pt-10 font-bold md:text-4xl text-xl">Suisei Hoshimachi</h1>
            <h2 className=" md:text-2xl text-gray-300 md:pb-3 pb-1">Vtuber Hololive JP</h2>
            <button className=" bg-sky-300 text-white md:text-2xl md:py-1 md:px-6 rounded-4xl font-bold hover:bg-sky-100
            hover:text-sky-300 transition-colors py-1 px-3">Follow</button>
            </div>    
            <div className=" md:pl-160 md:pt-7 flex md:space-x-20 space-x-15 text-gray-400 pl-5 pt-3">
                <div className="text-center font-semibold">
                    <h1 className="md:text-2xl text-xl">Followers</h1>
                    <p className="md:text-xl">270K</p>
                </div>
                <div className="text-center font-semibold">
                    <h1 className="md:text-2xl text-xl">Following</h1>
                    <p className="md:text-xl">132</p>
                </div>
                <div className="text-center font-semibold">
                    <h1 className="md:text-2xl text-xl">friends</h1>
                    <p className="md:text-xl">45</p>
                </div>
            </div>
           </div>

           <div className="pl-5 py-7 md:absolute md:right-30 md:top-200 bg-white md:p-15 md:rounded-4xl md:shadow-xl">
            <h1 className="font-bold mb-3 md:text-2xl text-xl">Contact for business</h1>
            <div className="text-xl space-y-3">
                <div>
            <h2 className="font-semibold">Number Phone</h2>
            <p>090-1234-5678 (manager 1)</p>
            <p>080-9876-5432(manager 2)</p>
                </div>
                <div>
            <h2 className="font-semibold">Gmail</h2>
            <p>SuisegHoshimachi22@gmail.com</p>
                </div>
                <div>
            <h2 className="font-semibold mb-3">Agency</h2>
            <img className="md:w-50 w-40" src="hololive.png" alt="" />
                </div>
                    
            </div>
           </div>

           <div className="bg-gray-100 md:space-y-10 md:py-20 pb-20">
             <div className="md:top-200 md:absolute text-2xl md:left-10 bg-white md:w-130 p-5 md:rounded-4xl space-y-3 md:shadow-xl"><b>Suisei Hoshimachi</b> friends
           <div className="flex space-x-3">
           <div className="md:w-40 w-1/3 hover:bg-sky-300 transition-colors duration-150 rounded-2xl p-2 hover:text-white">
            <img className="w-40 rounded-2xl" src="fubuki.jpg" alt="" />
            <div className="font-semibold text-xl pl-1 text-left">Shirakami Fubuki</div>
           </div>
           <div className="md:w-40 w-1/3 hover:bg-sky-300 transition-colors duration-150 rounded-2xl p-2 hover:text-white">
            <img className="w-40 rounded-2xl" src="watson.jpg" alt="" />
            <div className="font-semibold text-xl pl-1 text-left">Amelia Watson</div>
           </div>
           <div className="md:w-40 w-1/3 hover:bg-sky-300 transition-colors duration-150 rounded-2xl p-2 hover:text-white">
            <img className="w-40 rounded-2xl" src="moona.jpg" alt="" />
            <div className="font-semibold text-xl pl-1 text-left">Moona Hoshinova</div>
           </div>
           </div>
           <div className="md:flex space-x-3 hidden">
           <div className="md:w-40 w-30 hover:bg-sky-300 transition-colors duration-150 rounded-2xl p-2 hover:text-white">
            <img className="w-40 rounded-2xl" src="gura.jpg" alt="" />
            <div className="font-semibold text-xl pl-1 text-left">Gawr Gura</div>
           </div>
           <div className="md:w-40 w-30 hover:bg-sky-300 transition-colors duration-150 rounded-2xl p-2 hover:text-white">
            <img className="w-40 rounded-2xl" src="korone.jpg" alt="" />
            <div className="font-semibold text-xl pl-1 text-left">Korone Inugami</div>
           </div>
           <div className="md:w-40 w-30 hover:bg-sky-300 transition-colors duration-150 rounded-2xl p-2 hover:text-white">
            <img className="w-40 rounded-2xl" src="sakura.jpg" alt="" />
            <div className="font-semibold text-xl pl-1 text-left">Sakura Miko</div>
           </div>
           </div>
           <button className="font-semibold text-sky-500">See more</button>
           </div>

            <div>
            <div className="bg-white md:w-150 mx-auto md:p-5 md:rounded-3xl md:shadow-xl w-115 my-3 rounded-3xl">
                <img className="md:rounded-2xl md:w-150 rounded-t-3xl" src="/suisei1.jpg" alt="" />
                <div className=" p-3">
                <div className="font-bold text-2xl mt-2">Suisei Hoshimachi</div>
                <div className="">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sapiente, voluptatum nesciunt. Dolores, commodi accusamus. Quibusdam corporis deleniti tempore fugiat nesciunt ducimus, a accusantium sapiente facere aut impedit neque saepe ad?</div>
                </div>
                <div className="flex relative pb-3 md:pb-0 px-2 md:px-0">
                <div className="flex pr-5">
                <img className="w-11 pt-1" src="/like.png" alt="" />
                <div className=" mt-4 font-bold">400</div>
                </div>
                <div className="flex pr-5">
                <img className="w-9 pt-1" src="/comment.svg" alt="" />
                <div className=" mt-4 font-bold">400</div>
                </div>
                <div className="flex pr-5">
                <img className="w-8 pt-1 mr-1" src="/share.svg" alt="" />
                <div className=" mt-4 font-bold">400</div>
                </div>
                <div className="flex pr-5 absolute right-0">
                <img className="w-13 pt-1 mr-1" src="/other.png" alt="" />
                </div>
                </div>
           </div>
            </div>
            <div>
            <div className="bg-white md:w-150 w-115 mx-auto py-3 px-5 rounded-3xl md:shadow-xl">
                <div className="flex mb-2 space-x-3">
                <img className="w-13 rounded-full" src="/suisei2.jpg" alt="" />
                <div className="font-bold text-xl my-auto">Suisei Hoshimachi</div>

                </div>
                <div className="">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sapiente, voluptatum nesciunt. Dolores, commodi accusamus. Quibusdam corporis deleniti tempore fugiat nesciunt ducimus, a accusantium sapiente facere aut impedit neque saepe ad?</div>
                
                <div className="flex relative pt-3">
                <div className="flex pr-5">
                <img className="w-11 pt-1" src="/like.png" alt="" />
                <div className=" mt-4 font-bold">400</div>
                </div>
                <div className="flex pr-5">
                <img className="w-9 pt-1" src="/comment.svg" alt="" />
                <div className=" mt-4 font-bold">400</div>
                </div>
                <div className="flex pr-5">
                <img className="w-8 pt-1 mr-1" src="/share.svg" alt="" />
                <div className=" mt-4 font-bold">400</div>
                </div>
                <div className="flex pr-5 absolute right-0">
                <img className="w-12 pt-1 mr-1" src="/other.png" alt="" />
                </div>
                </div>
           </div>
            </div>
           </div>
               </Sidebar>
        </>
      
    )
}
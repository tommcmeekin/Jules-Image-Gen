const creations = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuANFmQpbG3q71-VAdxDoVIPRQtc5HBXGLyB5RLoPHV5yH1TIie66XqQoHDny2TC0rOC2jmF1-azcLxKv0cOGBFKEn3PmwNenzJZUe7FahTn7i_tf7HLjZU0Ol1L5MGsv0g0pUvQyAogY4hm6qE3SJjxaN_S2JpvHmo6p84awfNzAmXXGaGN-4dv9Hp0FOIPtI4I6cfuz0llQql2SrPyLWMtK6g-9UCtD5N-h8OLj25gDtKqVwXxp2U5BMR_oNH7HMEWdlMsd8M_LWA",
    alt: "Generated image of a futuristic city at night"
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjl9CjHTSDn3rQT6Lq0nRdx4C-ReZNcCZE3mgqp6bhwQ6qKM1RsAdcitDE4y2fess4IaUxpLXTF2cHZeAESJUZQZ3m2Cr38UtiDr02psS1pFuOruWY31dpDMs2ocVatzLPeQ12V496VVgtujNRAZfpU6EZB7ThNsMtpUeOa45nO_pseOy_EjghQUusN7a3QbO5j0jU-YhFl_eqB2qxGoHqQg0p6M-S73z_HXmOOAVW9KsBgJB-OPcyVF2hRkCkaK3LfdH0DWs9rt0",
    alt: "Generated image of an astronaut in a colorful nebula"
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGfvX3DyezfkE4E_TSHc65FwuQO2cN21uDNdOTNcusaYecfX6BY0Qckdz9W6ujjttrPPVUJSfcYjKi7qS7yMv6ijS-ogshCxZ73TpnOFd3H0U0drw9-xbD7dsPp7O31i1oTL7Ui1O_WpQZCUe_8KxDTUDMZVfgFY__JWuMzyEVGqUzslGXro9PZ814-6G3X7lWRPv3dd4ZoB5gDuUIzBERbQTkVKJ7fvAQ_PyfId0rI_1vEHQ7dZlVTpMYdlVujBSn78Ppuz5A2y0",
    alt: "Generated image of a fantasy landscape with floating islands"
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAK75wZIoSEobEeUe24AkMVZ3F-WsVlRfBbLjPtyqBCPajmdVxc5faLSs21SQAJKBizId_S_kWg-VbxldUvaWwoCHO4hDSR54aqgtQiUFhZz1ck2PHhnGiEDMkyb2UPpsBUHRJkQdr-MyE2S2cx9X_sEHNcRDvStCnwnyXP0Zd9svAh0LNvq3jg5EH2X6_Ps8dGPQSgIO05DA7uSgvYjSZPZXCR9IP2Yq-b2nANwLxBR-lMUOrk8gxv-zyGy7lSUVgVUe-kFToWi7I",
    alt: "Generated image of a cybernetic animal in a neon-lit alley"
  },
];

export default function Workspace() {
  return (
    <div className="col-span-12 lg:col-span-8 bg-[#151528] rounded-xl p-6 flex flex-col gap-6 h-[calc(100vh-4rem)] overflow-y-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Latest Generation</h2>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="aspect-[16/9] bg-[#111121] rounded-lg animate-pulse"></div>
        <div className="aspect-[16/9] bg-[#111121] rounded-lg animate-pulse"></div>
      </div>
      <div className="border-t border-white/10 my-2"></div>
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Your Creations</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {creations.map((creation, index) => (
          <div key={index} className="relative group aspect-square">
            <img className="w-full h-full object-cover rounded-lg" src={creation.src} alt={creation.alt} />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 rounded-lg">
              <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
                <span className="material-symbols-outlined !text-xl">download</span>
              </button>
              <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
                <span className="material-symbols-outlined !text-xl">zoom_in</span>
              </button>
              <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
                <span className="material-symbols-outlined !text-xl">favorite</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

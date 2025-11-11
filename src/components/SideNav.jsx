export default function SideNav() {
  return (
    <aside className="w-64 shrink-0 flex-col border-r border-white/10 bg-[#151528]">
      <div className="flex h-full flex-col justify-between p-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 px-2">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAFpY737G3L2uyWG_pDa49DBgAxsKMW0phhA0eBNR1ubrlTcA0K1DGD_AiKMN4qwGEHSGPoJicU_NOB0IX1thzyNCPMcOFbU6ziamRqg7NNWlDfuPNTuhLQCSZf3E2lmnOV13WH9kL6D9LMPIk6rcLhxC6y1yA5jnt_z1ZHpbChnyt2mOZbJL0p2GUTzMrDc7bKARYiI7Q1AN8mYigNbiUL3R_2cfrPxc6zEN_ylDPV2odlTbwVuU-FOCblfb7WIPBn8JgYHct6sS8")'}}
            ></div>
            <div className="flex flex-col">
              <h1 className="text-white text-base font-medium leading-normal">SynthArt AI</h1>
              <p className="text-white/60 text-sm font-normal leading-normal">Workspace</p>
            </div>
          </div>
          <nav className="flex flex-col gap-2 mt-4">
            <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/20 text-primary">
              <span className="material-symbols-outlined !text-2xl">auto_awesome</span>
              <p className="text-white text-sm font-medium leading-normal">Create</p>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-white/80 hover:bg-white/5 rounded-lg transition-colors">
              <span className="material-symbols-outlined !text-2xl">groups</span>
              <p className="text-sm font-medium leading-normal">Community Feed</p>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-white/80 hover:bg-white/5 rounded-lg transition-colors">
              <span className="material-symbols-outlined !text-2xl">grid_view</span>
              <p className="text-sm font-medium leading-normal">My Creations</p>
            </a>
          </nav>
        </div>
        <div className="flex flex-col gap-1">
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-white/80 hover:bg-white/5 rounded-lg transition-colors">
            <span className="material-symbols-outlined !text-2xl">settings</span>
            <p className="text-sm font-medium leading-normal">Settings</p>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-white/80 hover:bg-white/5 rounded-lg transition-colors">
            <span className="material-symbols-outlined !text-2xl">help</span>
            <p className="text-sm font-medium leading-normal">Help</p>
          </a>
        </div>
      </div>
    </aside>
  )
}

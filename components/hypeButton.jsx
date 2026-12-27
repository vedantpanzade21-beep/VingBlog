import { Flame } from "lucide-react"
function HypeButton({
    handlehype,
}) {

  return (
  
    <button
        onClick={handlehype}
        className="group flex items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-4 py-2.5 text-sm font-semibold text-orange-500 transition-all duration-300 hover:scale-105 hover:border-orange-500 hover:bg-orange-500 hover:text-white active:scale-95"
    >
        <Flame
            size={19}
            className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125"
        />
        <span>Hype</span>
    </button>
)}

export default HypeButton
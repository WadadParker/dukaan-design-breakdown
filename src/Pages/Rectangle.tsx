
const Rectangle = () => {
  return (
    <div className="flex justify-center items-center m-10 space-x-10">
        <svg width={700} height={700} className="bg-red-100 group">
            <rect
                x="200"
                y="70"
                width={0}
                height={300}
                fill="white"
                stroke="black"
                stroke-width="5" 
                className="group-hover:w-62 hover:fill-black transition-all"
            />
        </svg>
    </div>
  )
}

export default Rectangle
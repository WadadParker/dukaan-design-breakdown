
const Svg = () => {
  return (
    <div className="flex justify-center items-center m-10 space-x-10">
        <svg width={700} height={700}
         viewBox="0 0 700 700" 
         className="bg-red-100 group hover:w-75 transition-all">
             <circle
                cx="300"
                cy="360"
                r="200"
                fill="none"
                stroke="black"
                stroke-width="5"
            />
        </svg>
    </div>
  )
}

export default Svg
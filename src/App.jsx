import React, { useEffect } from 'react'
import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
const App = () => {
  const [num, setNum] = useState(12)
  const [type, setType] = useState("linear")
  const [gradients, setGradients] = useState([])

  const generateColor = () => {

    const rgb = 255 * 255 * 255;
    const random = Math.random() * rgb;
    const int = Math.floor(random)
    const hexCode = int.toString(16)
    const colorCode = hexCode.padEnd(6, "0");
    return `#${colorCode}`

  }

const generateGradient = ()=>{

  const colors=[];
  for(let i =0; i< num; i++){

        const color1 =  generateColor();
        const color2 =  generateColor();
        const degree = Math.floor(Math.random()*360);
        const degreeString = `${degree}deg`;
        if( type=== 'linear')
        {
          colors.push({
            gradient:`linear-gradient(${degreeString}, ${color1}, ${color2})`,
            css:`background:'linear-gradient(${degreeString}, ${color1}, ${color2})'`
          })
        }
        else{
          colors.push({
            gradient:`radial-gradient(circle, ${color1}, ${color2})`,
            css:`background:'radial-gradient(circle, ${color1}, ${color2})'`
          })

        }



       
       

  }
  console.log(colors);
  setGradients(colors)

}
const onCopy = (css)=>{

  console.log(css);
  navigator.clipboard.writeText(css);
  toast("Gradient code copied!", {position: 'top-center'})
}


useEffect(()=>{
    generateGradient();

},[num,type])

  return (


    <div className='min-h-screen  py-1'>
     
      <div className='w-9/12 mx-auto '>
        <div className='flex justify-between py-3 my-5 rounded-xl px-3'
        style={{background: generateColor()}}
        >
          <h1 className='text-3xl font-bold text-white'>🎨Gradient Generator  </h1>

          <div className='flex gap-4'>
            <input
              value={num}
              className='border border-slate-300 rounded-lg w-[100px] p-2'
              placeholder='12'
              onChange={(e) => setNum(Number(e.target.value))}
            />
            <select value={type} className='border border-slate-300 rounded-lg w-[100px] p-2 ' onChange={(e) => setType(e.target.value)}>
              <option value='linear' className=' border rounded-lg'>Linear</option>
              <option value='radial'>Radial</option>
            </select>
            <button className='px-12 py-2 bg-rose-500 text-white rounded-lg font-medium ' onClick={generateGradient}>Generate</button>
          </div>

        </div>



          <div className='grid grid-cols-4 gap-4 justify-center place-items-center'>
            {
              gradients.map((item, index) => (

                <div key={index}
                      className='w-[200px] h-[140px] rounded-lg relative'  style={
                        {
                        background:item.gradient
                        }
                        }>
                        <div className='absolute bottom-0 right-0'>
                          <button
                            onClick={() => onCopy(item.css)}
                            className="bg-black/60 text-white mx-1 my-1 rounded-lg px-1 py-0.5 shadow-md hover:bg-black/90 transition-colors duration-200 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 font-family"
                            style={{ fontFamily: 'inherit' }}
                          >
                            Copy
                          </button>
                        </div>
                </div>


              ))
            }

          </div>
      </div>
      <ToastContainer/>
    </div>
  )
}

export default App
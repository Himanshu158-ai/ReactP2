import React from 'react'
import Card from './components/Card';

const App = () => {


  const services = [
  {
    id: 1,
    heading: "Полный спектр услуг",
    para: "Мы предлагаем профессиональное обслуживание"
  },
  {
    id: 2,
    heading: "Надёжный сервис и диагнос",
    para: "Современное оборудование помогает"
  },
  {
    id: 3,
    heading: "Профессиональный уход за",
    para: "Наша команда обеспечивает "
  },
  {
    id: 4,
    heading: "Качественный ремонт и",
    para: "Мы используем только проверенные техно"
  }
];

  return (
    <main className='w-full bg-[#1C1817] text-gray-200 p-8'>
      <section className='h-[100vh] w-full flex flex-col gap-10'>
        <div>
          <h1 className='w-[50%] text-6xl font-semibold'>предлагаем профессиональное</h1>
        </div>
        <div className='flex flex-col'>
          <div >
            <p className='text-2xl font-thin text-gray-200'>NPS-Net Promote Score</p>
            <p className='text-2xl font-thin text-gray-200'>CSI-Computer Society of India </p>
          </div>
          <div className='flex items-center justify-end gap-3 relative'>
            <div className='h-[10rem] w-[11rem] absolute right-[70%] rounded-full flex justify-center items-center flex-col text-center'>
              <h2 className='font-bold text-lg'>meu irmão!</h2>
              <p className='text-sm leading-[0.9] text-gray-300'>Lorem ipsum dolor sit amet. hello world.</p>
            </div>
            <div className='h-[10rem] w-[10rem] absolute right-[55%] z-4 bottom-[36%] bg-gray-200 rounded-full flex justify-center items-center'>
              <h1 className='text-black text-5xl font-semibold'>10%</h1>
            </div>
            <div className='h-[15rem] w-[15rem] absolute right-[36%] z-3 bottom-[26%] rounded-full bg-gradient-to-r from-orange-800  via-orange-600 to-yellow-600 flex flex-col justify-center items-center text-center mr-[ -10px]'>
              <h1 className='text-6xl font-semibold'>60%</h1>
              <h2 className='font-bold text-lg'>meu irmão!</h2>
              <p className='text-sm leading-[0.9] text-gray-300 w-[80%]'>Lorem ipsum dolor sit amet. hello world.</p>
            </div>
            <div className="h-[30rem] w-[30rem] rounded-full
bg-[radial-gradient(circle,rgba(255,170,0,0.9)_0%,rgba(249,86,10,0.63)_30%,rgba(240,118,12,0.2)_50%,transparent_70%)] flex flex-col justify-center items-center text-center">
              <h1 className='text-7xl font-semibold'>90%</h1>
              <h2 className='font-semibold text-[2rem]'>meu irmão!</h2>
              <p className='text-sm leading-[0.9] text-gray-300 w-[50%]'>Lorem ipsum dolor sit amet. hello world.</p>
            </div>
          </div>
        </div>
      </section>
      <section className='h-[100vh] w-full mt-20'>
        <div className='flex flex-col gap-4'>
          <h1 className='text-4xl font-semibold text-gray-300'>Ecosystem of Trust</h1>
          <div className='flex flex-col'>
            <p className='text-gray-400 text-xl font-semibold'>Надёжныйсервисидиагностика</p>
            <p className='text-gray-200 text-xl font-semibold w-[40%]'>оборудование помогает быстро выявить и устранить любые коман</p>
          </div>
        </div>
        <div className='h-[68vh] w-full flex justify-end gap-10 items-end p-5'>
          <div className='h-[70%] w-[22%] bg-[linear-gradient(to_bottom,transparent_0%,transparent_35%,rgba(255,98,0,0.9)_100%)] flex flex-col justify-between p-5'>
            <h1 className='text-center text-5xl'>2025</h1>
            <p className='text-[0.7rem] text-gray-200 leading-[0.9] text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae molestiae amet illum excepturi? Optio quibusdam harum, vitae neque tenetur, at est possimus.</p>
          </div>
          <div className='h-[86%] w-[22%] bg-[linear-gradient(to_bottom,transparent_0%,transparent_35%,rgba(255,98,0,0.9)_100%)] flex flex-col justify-between p-5'>
            <h1 className='text-center text-5xl'>2026</h1>
            <p className='text-[0.7rem] text-gray-200 leading-[0.9] text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae molestiae amet illum excepturi? Optio quibusdam harum, vitae neque tenetur, at est possimus.</p>
          </div>
          <div className='h-[99%] w-[22%] bg-[linear-gradient(to_bottom,transparent_0%,transparent_35%,rgba(255,98,0,0.9)_100%)] flex flex-col justify-between p-5'>
            <h1 className='text-center text-5xl'>2027</h1>
            <p className='text-[0.7rem] text-gray-200 leading-[0.9] text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae molestiae amet illum excepturi? Optio quibusdam harum, vitae neque tenetur, at est possimus.</p>
          </div>
        </div>
      </section>
      <section className='h-[100vh] w-full mt-10'>
      <nav className='w-full flex gap-15'>
        <h2 className='text-xl font-semibold text-gray-300 w-[15%] leading-[0.9]'>meu amigo! Como estás? komgohs</h2>
        <h2 className='text-xl font-semibold text-gray-300 w-[15%] leading-[0.9]'>Espero que o teu dia combo</h2>
      </nav>
      <div className='w-full h-[calc(100vh-1rem)] flex gap-30'>
        <div className='w-[43%]  h-[85%] flex flex-col justify-end gap-22'>
          <h1 className='text-4xl font-semibold'>Полный спектр услуг для вашего авто для</h1>
          <p className='text-sm text-gray-300 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo possimus nihil quidem, officiis, neque assumenda, eius vitae quas quasi sed doloremque voluptas delectus architecto incidunt? Suscipit placeat ipsa error sed.</p>
        </div>
        <div className='h-[85%] w-[60%] flex flex-wrap gap-4'>
          {services.map((data, idx) => (
            <Card key={idx} data={data}/>
          ))}
        </div>
      </div>
      </section>
    </main>
  )
}

export default App
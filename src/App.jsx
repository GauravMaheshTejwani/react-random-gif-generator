import './App.css'
import Random from './components/Random'
import Tag from './components/Tag'
function App() {

  return (
    <div className='w-full min-h-screen flex flex-col background relative items-center'>
      <h1 className='mx-auto text-center bg-white rounded-lg w-11/12 mt-[40px] text-3xl font-bold px-10 py-2'>RANDOM GIFS</h1>
      <div className='flex flex-col w-full items-center gap-y-10 mt-[30px]'>
        <Random></Random>
        <Tag></Tag>
      </div>
    </div>
  )
}

export default App

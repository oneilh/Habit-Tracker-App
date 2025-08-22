import './App.css'


import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Date from './components/Date';
import Schedule from './components/schedule/Schedule';



function App() {

  return (
    <main className='w-[90%] mx-auto flex flex-col gap-12 pt-8'>
      <Navbar />
      <section className='flex flex-col gap-8'>
        <section className='flex gap-2'>
          <Date />
          <Date date={{
            date: 17,
            day: "Tue",
          }} />
          <Date bg='bg-black' txtColor='text-white' date={{
            date: 18,
            day: "Wed",
          }} />
          <Date bg='bg-slate-100' date={{
            date: 19,
            day: "Thurs",
          }} />
          <Date bg='bg-slate-100' date={{
            date: 20,
            day: "Fri",
          }} />
          <Date bg='bg-slate-100' date={{
            date: 21,
            day: "Sat",
          }} />

        </section>

       <Schedule/>

      </section>
      <Footer />
    </main>

  )
}

export default App

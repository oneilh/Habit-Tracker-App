import { IoTvOutline } from "react-icons/io5";
import { LuBellDot } from "react-icons/lu";
const Navbar = () => {
    return (
        <nav className='flex justify-between'>
            <h1 className='text-3xl font-black'>Good morning, <br /> <span className='text-5xl'> Diana </span></h1>
            <div className='flex gap-6'>
                <IoTvOutline className='text-3xl cursor-pointer' />
                <LuBellDot className='text-3xl cursor-pointer' />
            </div>
        </nav>
    )
}

export default Navbar

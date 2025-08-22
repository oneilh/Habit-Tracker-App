import { GoHomeFill } from "react-icons/go";
import { FaPlus } from "react-icons/fa6";
const Footer = () => {
    return (
        <footer className='flex justify-center gap-10 items-center'>
            <GoHomeFill className='text-3xl cursor-pointer' />
            <div className='w-fit flex bg-violet-500 p-4 rounded-2xl'>
                <FaPlus className='text-white' />
            </div>
            <img src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D" alt="profile image" className='w-10 h-10 rounded-full object-cover' />
        </footer>
    )
}

export default Footer

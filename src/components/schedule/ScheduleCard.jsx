import { FaBook } from "react-icons/fa";

const ScheduleCard = (props) => {
    return (
        <div className={`flex flex-col gap-12 ${props.schedule.styling} p-6 rounded-2xl min-w-[20.75rem]`}>
            <section className=" flex justify-between">
                <FaBook className="text-3xl" />
                <div className="h-[30px] w-[30px] rounded-full border-2 border-black"></div>
            </section>

            <section className="flex flex-col">
                <p className="text-xl font-semibold">{props.schedule.title}</p>
                <p className="text-lg">{props.schedule.desc}</p>
            </section>
        </div>
    )
}

export default ScheduleCard

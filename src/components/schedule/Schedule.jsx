
import ScheduleCard from "./ScheduleCard";
import { data } from "./scheduleInfo";
const Schedule = () => {
    return (
        <div className='flex gap-4 flex-wrap scrollbar-hide'>
           {data.map(schedule => {
            return <ScheduleCard key={schedule.id} schedule={schedule}/>;
           })}
        </div>
    )
}

export default Schedule;

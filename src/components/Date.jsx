
const Date = (props) => {

    function background() {
        if (props.bg) {
            return props.bg
        }
        return 'bg-green-300'

    }
    function text() {
        if (props.txtColor == 'text-white') {
            return props.txtColor
        }
        return 'text-black'
    }

    function date() {
        if (props.date?.date) {
            return props.date.date
        }
        return 16
    }


    return (
        <div className={'w-fit p-4 flex flex-col text-center rounded-3xl ' + background() + " " + text()}>
            <p className='font-black'>{date()}</p>
            <p className={'font-light ' + props.txtColor}>{(props.date) ? props.date.day : 'Mon'}</p>
        </div>
    )
}

export default Date

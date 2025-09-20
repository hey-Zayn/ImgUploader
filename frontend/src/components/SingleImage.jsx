import { X } from 'lucide-react'
import React from 'react'

const SingleImage = ({ img, index, preview, setPreview }) => {
    const deleteHandler = async () => {

        const copy = [...preview]
        copy.splice(index, 1);
        setPreview(copy);

    }
    console.log(index);

    return (
        <div>
            <div className='relative w-[80px] h-[80px]'>
                <img src={img} alt="" className='w-[80px] h-[80px] object-cover rounded-xl' />
                <button onClick={deleteHandler} className='absolute -top-3 -right-2 w-[20px] h-[20px] bg-red-500 text-white rounded-full flex justify-center items-center'> <X /> </button>
            </div>
        </div>
    )
}

export default SingleImage
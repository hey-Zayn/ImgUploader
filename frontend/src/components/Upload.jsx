import React, { useRef, useState } from 'react'
import { Image, UploadCloudIcon } from 'lucide-react'
import SingleImage from './SingleImage';
const Upload = () => {
    const inputRef = useRef(null);
    const [preview, setPreview] = useState([]);
    const onClikcHandler = () => {
        if (inputRef.current) {
            inputRef.current.click();
        }
    }

    const fileHandler = (e) => {
        // setPreview( e.target.files);
        const files = Array.from(e.target.files);
        const slicedFiles = files.slice(0,6 - preview.length);
        slicedFiles.map((file) => {
            const fileReader = new FileReader();
            fileReader.onload = (e) => {
                converter(e.target.result)
            }
            fileReader.readAsDataURL(file)
        })

        function converter(file) {
            setPreview(prevFile => [...prevFile, file]);
        }

    }


    
    return (
        <div className='w-[60%] bg-gray-200  rounded-xl text-black/50 p-10 space-y-4'>
            <div className='w-full '>
                <span className='flex '>
                    <h1 className='text-[18px] flex items-center gap-1'> image <Image size={16} /></h1>
                </span>
            </div>
            <div onClick={onClikcHandler} className='w-full border border-dashed  h-[100px]  rounded-lg flex justify-center items-center gap-1 text-gray-500 group hover:bg-blue-600/5 transition duration-300'>
                <input ref={inputRef} onChange={fileHandler} type='file' className='hidden ' multiple accept='image/png, image/jpeg, image/jpg' />
                <UploadCloudIcon className='group-hover:text-blue-600' />
                <span className='group-hover:text-blue-600 '>Upload images from 0 to 6</span>
            </div>
            <div className='flex gap-2 '>
                {
                    preview.map((img, inx) => (
                        // <div key={inx} className='w-[80px] h-[80px]'>
                        //     <img src={img} alt="" className='w-[80px] h-[80px] object-cover rounded-xl'/>
                        // </div>
                        <SingleImage img={img} index={inx}  preview={preview} setPreview={setPreview}  key={inx}/>
                    ))
                }
            </div>
        </div>
    )
}

export default Upload
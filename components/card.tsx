"use client";

import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import XIcon from '@mui/icons-material/X';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GoogleIcon from '@mui/icons-material/Google';

export default function Card() {
    return (
        <div className="flex flex-col h-full gap-2 border-2 rounded-2xl border-gray-400 p-10">
            <h1 className="text-3xl font-bold"><span className="text-orange-500">R</span>achtipong</h1>
            <img
                className="w-full h-80 rounded-2xl"
                src={"/Me.jpg"}
            />
            <div className="flex flex-col items-center justify-center">
                <h1 className='text-xl'>STU ID: 6552410024</h1>
                <h1 className="text-md text-gray-500 mt-2">Fullstack Web Developer</h1>
                <div className="flex flex-row gap-2 mt-10">
                    <FacebookRoundedIcon fontSize='large'/> {/* icon จาก mui icon ต้องใส่ fontSize */}
                    <XIcon fontSize='large'/>
                    <InstagramIcon fontSize='large'/>
                    <LinkedInIcon fontSize='large'/>
                    <GoogleIcon fontSize='large'/>
                </div>
                <button className='bg-orange-500 w-full h-15 rounded-2xl p-2 mt-10 text-black text-2xl font-bold cursor-pointer'>HIRE ME !!!</button>
            </div>
        </div>
    )
}
import React from 'react'
import { Link } from 'react-router';
import Img from '../components/layout/Img';
import FeatureImg from '../../public/assets/FeatureImg.png'
import Circle from '../components/layout/Circle';

const Features = () => {
    return (
        <div className="bg-signUpBg h-[100vh] overflow-hidden">
            <div className='container'>
                {/* ~~~~~~~~~ [Login Logo] ~~~~~~~~~ */}
                <div>
                    <h2 className='logo font-alata text-[30px] font-[700] top-[90px] absolute'>FreeTiy</h2>
                </div>

                <div className='absolute top-[193px] left-[959px]'>
                    <Circle/>
                </div>

                <div className='relative text-center top-[180px]'>
                    <Link to='/Login' className='font-alata text-[#fff] px-4 py-[34px] rounded-[50%] bg-[#2F3267F5] hover:bg-[#41447ef5] transition-all'>Go Back</Link>
                </div>

                <div className='flex justify-center'>
                    <picture>
                        <Img src={FeatureImg} imgClassName='w-[900px] mt-[130px] '/>
                    </picture>

                    <div className='absolute flex flex-col gap-y-9 ml-[990px] mt-[300px]'>
                        <div className='p-8 border-2 border-[#1DB3FF] rounded-[20px] before:w-[30px] before:h-[30px] before:rounded-[50%] before:bg-[#1DB3FF] before:absolute before:ml-[-90px] before:mt-[14px] relative left-[30px]'>
                            <h4 className='font-alata text-[30px] font-[400] text-[#fff] mb-[10px]'>stay connected</h4>
                            <p className='font-alata text-[16px] font-[400] text-[#fff]'>We have everything you need to feel closer to your favourite people.</p>
                        </div>

                        <div className='w-[430px] p-8 border-2 border-[#1DB3FF] rounded-[20px] before:w-[30px] before:h-[30px] before:rounded-[50%] before:bg-[#1DB3FF] before:absolute before:ml-[-90px] before:mt-[14px] relative left-[100px]'>
                            <h4 className='font-alata text-[30px] font-[400] text-[#fff] mb-[10px]'>Enojoy video calls</h4>
                            <p className='font-alata text-[16px] font-[400] text-[#fff] w-[400px]'>ring your conversations to life with fun AR effects, message effects and selfie stickers.</p>
                        </div>

                        <div className='w-[510px] p-8 border-2 border-[#1DB3FF] rounded-[20px] before:w-[30px] before:h-[30px] before:rounded-[50%] before:bg-[#1DB3FF] before:absolute before:ml-[-90px] before:mt-[14px] relative left-[60px]'>
                            <h4 className='font-alata text-[30px] font-[400] text-[#fff] mb-[10px]'>Your chats, your way</h4>
                            <p className='font-alata text-[16px] font-[400] text-[#fff]'>Choose from fun themes and colours to make your chats more personal.</p>
                        </div>
                    </div>

                    <div className='absolute flex flex-col gap-y-9 left-[250px] mt-[350px] text-right'>
                        <div className='w-[440px] p-8 border-2 border-[#1DB3FF] rounded-[20px] before:w-[30px] before:h-[30px] before:rounded-[50%] before:bg-[#1DB3FF] before:absolute before:ml-[60px] before:mt-[14px]'>
                            <h4 className='font-alata text-[30px] font-[400] text-[#fff] mb-[10px]'>Express yourself</h4>
                            <p className='font-alata text-[16px] font-[400] text-[#fff]'>Bring your conversations to life with fun AR effects, message effects and selfie stickers.</p>
                        </div>

                        <div className='w-[300px] p-8 border-2 border-[#1DB3FF] rounded-[20px] before:w-[30px] before:h-[30px] before:rounded-[50%] before:bg-[#1DB3FF] before:absolute before:ml-[60px] before:mt-[14px] relative left-[170px]'>
                            <h4 className=' font-alata text-[30px] font-[400] text-[#fff] mb-[10px]'>Let the conversation flow</h4>
                            <p className='font-alata text-[16px] font-[400] text-[#fff]'>Choose the exact message that you want to reply to or forward, directly in your chat.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Features
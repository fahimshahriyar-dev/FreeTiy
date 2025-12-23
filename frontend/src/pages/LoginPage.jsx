import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { LoaderIcon, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router";

// img
import Img from "../components/layout/Img";
import logoName from "../../public/assets/logoName.png";
import loginImg from "../../public/assets/loginImg.png";
import TypeWriter from "../components/layout/TypeWriter";

function LoginPage() {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const { login, isLoggingIn } = useAuthStore();

    const handleSubmit = (e) => {
        e.preventDefault();
        login(formData);
    };

    // show and hide pass
    const [showPass, setShowPass] = useState(false);
    const togglePass = () => {
        setShowPass(!showPass);
    };

    return (
        <div className="bg-signUpBg min-h-screen overflow-x-hidden flex">
            <div className="container mx-auto px-4 lg:px-0">
                {/* logo */}
                <div>
                    <h2 className="logo font-alata text-[30px] font-[700] absolute top-[40px] lg:top-[90px] left-4 lg:left-auto">
                        FreeTiy
                    </h2>
                    <div className="absolute w-[270px] h-[650px] border-[3px] border-[#1F26D2] border-r-transparent border-b-transparent rounded-ss-[30px] rounded-se-[5px] rounded-es-[5px] top-[160px] left-[200px] hidden lg:block"></div>
                    <div className="absolute w-[280px] h-[450px] border-[3px] border-[#1F26D2] border-r-transparent border-b-transparent rounded-ss-[30px] rounded-se-[5px] rounded-es-[5px] top-[205px] left-[250px] hidden lg:block"></div>
                </div>
                <div className="flex">
                    {/* auth */}
                    <div className="w-full lg:w-auto">
                        {/* heading */}
                        <div className="relative hidden lg:block">
                            <Img
                                src={logoName}
                                className="mt-[245px] w-[422px] mb-[34px]"
                            />
                            <div className="absolute top-[-25px] left-[305px]">
                                <TypeWriter
                                    words={["p", "m"]}
                                    textClassName="text-[#FFFFFF] text-[66px]"
                                />
                            </div>
                        </div>
                        {/* FORM */}
                        <div className="flex flex-col w-full max-w-[445px] mx-auto lg:mx-0 mt-[100px] lg:mt-0">
                            {/* form title */}
                            <p className="font-alata text-[18px] md:text-[24px] lg:text-[32px] text-[#fff] mb-[40px] md:mb-[80px] lg:mb-[150px]">
                                FreeTiy makes it easy and fun to stay close to
                                your favourite person.
                            </p>
                            <form
                                onSubmit={handleSubmit}
                                className="flex flex-col gap-y-6 md:gap-y-8 lg:gap-y-10"
                            >
                                {/* EMAIL INPUT */}
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            email: e.target.value,
                                        })
                                    }
                                    className="relative font-alata w-full h-[44px] text-[#fff] bg-transparent border-solid border-[1px] border-[#fff] rounded-[30px] px-6 outline-0"
                                    placeholder="Enter your email"
                                />

                                {/* PASSWORD INPUT */}
                                <div className="relative">
                                    <input
                                        type={showPass ? "text" : "password"}
                                        value={formData.password}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                password: e.target.value,
                                            })
                                        }
                                        className="font-alata w-full h-[44px] text-[#fff] bg-transparent border-solid border-[1px] border-[#fff] rounded-[30px] px-6 pr-14 outline-0"
                                        placeholder="Enter your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={togglePass}
                                        className="text-[20px] md:text-[24px] text-[#ffffff] absolute right-5 top-1/2 -translate-y-1/2"
                                    >
                                        {showPass ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                                    </button>
                                </div>

                                {/* SUBMIT BUTTON */}
                                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-x-6">
                                    <button
                                        className="font-alata text-[#fff] py-[9px] px-11 bg-[#2F3267F5] rounded-[30px] hover:bg-[#41447ef5] transition-all z-10 w-full md:w-auto"
                                        type="submit"
                                        disabled={isLoggingIn}
                                    >
                                        {isLoggingIn ? (
                                            <LoaderIcon className="w-5 h-5 animate-spin mx-auto" />
                                        ) : (
                                            "Sign In"
                                        )}
                                    </button>
                                    <div className="hidden md:block w-[2px] h-[40px] bg-[#1F26D2]"></div>
                                    <div className="font-alata text-[14px] text-center md:text-left">
                                        <span className="text-[#1F26D2]">Don't have an account? </span>
                                        <Link
                                            to="/signup"
                                            className="text-[#fff] cursor-pointer hover:underline"
                                        >
                                            Sign Up
                                        </Link>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    {/* img */}
                    <div className="hidden lg:block ml-[75px] before:absolute before:w-[2px] before:h-[750px] before:bg-[#1F26D2] before:right-[349px] before:bottom-0 before:shadow-loginLineShadow before:rounded-[50%]">
                        <Img
                            src={loginImg}
                            className="w-[647.28px] mt-[200px]"
                        />
                    </div>
                </div>
            </div>

            {/* right side design */}
            <div className="hidden lg:block">
                <div className="relative">
                    <h3 className="font-alata text-[22px] font-[400] text-[#fff] mt-[204px] right-[209px] absolute pb-[42px]">
                        Features
                    </h3>

                    <div className="absolute w-[241px] h-[162px] bg-[#2F3267F5] top-[269px] right-[58px] rounded-[5px] pt-2 pb-6 px-[25px]">
                        <div className=" absolute w-7 h-7 bg-[#2F3267F5] rotate-[45deg] left-[-14px] top-[25px]"></div>
                        <h4 className="font-alata text-[20px] font-[400] text-[#fff] mb-[34px]">
                            stay connected
                        </h4>
                        <p className="font-alata text-[15px] font-[400] text-[#fff]">
                            We have everything you need to feel closer to your
                            favourite people.
                        </p>
                    </div>

                    <div className="absolute w-[241px] h-[162px] bg-[#2F3267F5] top-[493px] right-[58px] rounded-[5px] pt-2 pb-6 px-[25px]">
                        <div className=" absolute w-7 h-7 bg-[#2F3267F5] rotate-[45deg] left-[-14px] top-[25px]"></div>
                        <h4 className="font-alata text-[20px] font-[400] text-[#fff] mb-[34px]">
                            Your chats, your way
                        </h4>
                        <p className="font-alata text-[15px] font-[400] text-[#fff]">
                            Choose from fun themes and colours to make your
                            chats more personal.
                        </p>
                    </div>

                    <div className="absolute w-[241px] h-[177px] bg-featureCardBg top-[717px] right-[58px] rounded-[5px] pt-2 pb-6 px-[25px]">
                        <div className=" absolute w-7 h-7 bg-[#2F3267F5] rotate-[45deg] left-[-14px] top-[25px]"></div>
                        <h4 className="font-alata text-[20px] font-[400] text-[#fff] mb-[27px]">
                            Enojoy video calls
                        </h4>
                        <p className="font-alata text-[15px] font-[400] text-[#fff]">
                            ring your conversations to life with fun AR effects,
                            message effects and selfie stickers.
                        </p>
                    </div>

                    <div className="absolute w-[241px] h-[80px] top-[810px] right-[58px] rounded-b flex justify-center text-center bg-featureBtnBg">
                        <Link
                            to="/features"
                            className="mt-[50px] w-[241px] bg-[#2f32671a] h-[30px] text-[15px] font-[400] text-[#ffffff91] rounded-t-[50px] border-t-[2px] border-t-[#ffffff91] border-t-solid border-r-[1px] border-r-[#ffffff91] border-r-solid border-l-[1px] border-l-[#ffffff91] border-l-solid hover:border-[#fff] hover:text-[#fff] transition-all"
                        >
                            See More
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default LoginPage;
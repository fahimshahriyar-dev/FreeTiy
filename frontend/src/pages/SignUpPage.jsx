import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import {
    MessageCircleIcon,
    LockIcon,
    MailIcon,
    UserIcon,
    LoaderIcon,
    Eye,
    EyeOff,
} from "lucide-react";
import { Link } from "react-router";
import Spline from '@splinetool/react-spline';

function SignUpPage() {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
    });
    const [retypePassword, setRetypePassword] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const { signup, isSigningUp } = useAuthStore();

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validate passwords match
        if (formData.password !== retypePassword) {
            setPasswordError("Passwords do not match");
            return;
        }
        
        setPasswordError("");
        signup(formData);
    };

    // show and hide pass
    const [showPass, setShowPass] = useState(false);
    const [showRetypePass, setShowRetypePass] = useState(false);
    const togglePass = () => {
        setShowPass(!showPass);
    };
    const toggleRetypePass = () => {
        setShowRetypePass(!showRetypePass);
    };

    return (
        <div className="bg-signUpBg min-h-screen overflow-x-hidden">
            <div className="px-4 md:px-8 lg:px-[250px]">
                <div>
                    <h2 className="logo font-alata text-[30px] font-[700] absolute top-[40px] lg:top-[90px]">
                        FreeTiy
                    </h2>
                </div>
                <div className="flex mt-[120px] md:mt-[160px] lg:mt-[220px]">
                    <div className="w-full lg:w-auto">
                        {/* title */}
                        <div>
                            <h2 className="font-alata text-[32px] md:text-[48px] lg:text-[60px] text-[#fff] max-w-[600px]">
                                SignUp and stay close with your friends.
                            </h2>
                        </div>
                        <div>
                            {/* ~~~~~~~~~ [Login Input] ~~~~~~~~~ */}
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-6 md:space-y-8 lg:space-y-10 mt-[30px] md:mt-[40px] lg:mt-[50px]"
                            >
                                {/* FULL NAME */}
                                <div>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={formData.fullName}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    fullName: e.target.value,
                                                })
                                            }
                                            className='font-alata w-full lg:w-[75%] h-[44px] text-[#fff] bg-transparent border-solid border-[1px] border-[#fff] rounded-[30px] px-6 outline-0'
                                            placeholder="User name"
                                        />
                                    </div>
                                </div>

                                {/* EMAIL INPUT */}
                                <div>
                                    <div className="relative">
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    email: e.target.value,
                                                })
                                            }
                                            className='font-alata w-full lg:w-[75%] h-[44px] text-[#fff] bg-transparent border-solid border-[1px] border-[#fff] rounded-[30px] px-6 outline-0'
                                            placeholder="Enter your email"
                                        />
                                    </div>
                                </div>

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
                                        className='font-alata w-full lg:w-[75%] h-[44px] text-[#fff] bg-transparent border-solid border-[1px] border-[#fff] rounded-[30px] px-6 pr-14 outline-0'
                                        placeholder="Enter your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={togglePass}
                                        className="text-[20px] md:text-[24px] text-[#ffffff] absolute right-5 lg:right-[calc(25%+20px)] top-1/2 -translate-y-1/2"
                                    >
                                        {showPass ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                                    </button>
                                </div>

                                {/* RETYPE PASSWORD INPUT */}
                                <div className="relative">
                                    <input
                                        type={showRetypePass ? "text" : "password"}
                                        value={retypePassword}
                                        onChange={(e) => {
                                            setRetypePassword(e.target.value);
                                            if (passwordError) setPasswordError("");
                                        }}
                                        className='font-alata w-full lg:w-[75%] h-[44px] text-[#fff] bg-transparent border-solid border-[1px] border-[#fff] rounded-[30px] px-6 pr-14 outline-0'
                                        placeholder="Retype your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={toggleRetypePass}
                                        className="text-[20px] md:text-[24px] text-[#ffffff] absolute right-5 lg:right-[calc(25%+20px)] top-1/2 -translate-y-1/2"
                                    >
                                        {showRetypePass ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                                    </button>
                                </div>

                                {/* PASSWORD ERROR MESSAGE */}
                                {passwordError && (
                                    <div className="text-red-400 font-alata text-[14px] mt-[-20px]">
                                        {passwordError}
                                    </div>
                                )}

                                {/* SUBMIT BUTTON */}
                                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-x-6">
                                    <button
                                        className='font-alata text-[#fff] py-[9px] px-11 bg-[#2F3267F5] rounded-[30px] hover:bg-[#41447ef5] transition-all w-full md:w-auto'
                                        type="submit"
                                        disabled={isSigningUp}
                                    >
                                        {isSigningUp ? (
                                            <LoaderIcon className="w-5 h-5 animate-spin mx-auto" />
                                        ) : (
                                            "Create Account"
                                        )}
                                    </button>
                                    <div className="hidden md:block w-[2px] h-[40px] bg-[#1F26D2]"></div>
                                    <div className="font-alata text-[14px] text-center md:text-left">
                                        <span className="text-[#1F26D2]">Already have an account? </span>
                                        <Link
                                            to="/login"
                                            className="text-[#fff] cursor-pointer hover:underline"
                                        >
                                            Sign In
                                        </Link>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* globe */}
                    <div className="hidden lg:block w-[500px] ml-auto before:absolute before:w-[2px] before:h-[650px] before:bg-[#1F26D2] before:left-[960px] before:bottom-[80px]">
                        <Spline scene="https://prod.spline.design/h1CSfIYVBJaughVI/scene.splinecode" />
                    </div>
                </div>
            </div>
        </div>
    );
}
export default SignUpPage;
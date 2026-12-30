
import { useState } from 'react';
import { useDispatch } from "react-redux";
import { Logo, Inputbox, Cobutton } from './indexs';
import { useNavigate } from 'react-router-dom';
import authservice from '../services/appwrite/authantication';
import { useForm } from 'react-hook-form';
import { login } from '../slices/slices';
import Showbutton from './showbutton';
function SignIn() {
    const dispatch = useDispatch();
    const naviforce = useNavigate();
    const [shows , setshows] = useState(true)
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm();

    const [error, seterror] = useState('');

    const signIn = async (data) => {
        seterror('');

        try {
            const response = await authservice.createAccount(data);

            if (response) {
                const userData = await authservice.getCurrentUser();

                if (userData) dispatch(login(userData));

                naviforce('/');
            }
        } catch (error) {
            seterror(error.message || "Something went wrong");
        }
    };

    const inputStyle = `
        w-full px-4 py-3 rounded-xl
        bg-gray-300 text-black
        border border-zinc-700
        placeholder:text-zinc-500
        outline-none
        transition-all duration-300
        focus:border-blue-500
        focus:ring-2 focus:ring-blue-500/20
        hover:border-zinc-500
    `;

    return (
        <div className="
            min-h-screen w-full
            flex items-center justify-center
            bg-white
            dark:bg-zinc-900
            px-4 py-12
            relative overflow-hidden
        ">

            {/* Background Effects */}
            <div className="
                absolute w-72 h-72
              accent-bg
                rounded-full blur-[100px]
                -top-20 -left-20
            " />

            <div className="
                absolute w-72 h-72
               accent-bg
                rounded-full blur-[100px]
                -bottom-20 -right-20
            " />

            {/* Main Card */}
            <div className="
                relative z-10
                w-full max-w-md
                bg-white
                dark:bg-zinc-800
                border border-zinc-800
                dark:border-zinc-400
                rounded-3xl
                shadow-2xl shadow-black/40
                p-6 sm:p-9
                transition-all duration-300
               
            ">

                {/* Logo */}
                <div className="flex justify-center mb-7">
                    <Logo
                    className='text-black dark:text-white'
                    />
                </div>

                {/* Heading */}
                <div className="text-center mb-8 space-y-2">

                    <h2 className="
                        text-3xl sm:text-4xl
                        font-bold tracking-tight
                        text-gray-600
                        dark:text-gray-100
                    ">
                        Create Account
                    </h2>

                    <p className="text-zinc-400 dark:text-zinc-300 text-sm">
                        Join VinGBlog and start sharing your ideas.
                    </p>

                </div>

                {/* Error */}
                {error && (
                    <div className="
                        mb-5 p-3 rounded-xl
                        bg-red-500/10
                        border border-red-500/30
                        text-red-400 text-sm
                        flex items-center
                    ">
                        <span>⚠</span>
                        Internet Connnection fail
                    </div>
                )}

                {/* Form */}
                <form
                    onSubmit={handleSubmit(signIn)}
                    className="space-y-5"
                >

                    {/* Username */}
                    <div className="space-y-2">

                        <Inputbox
                            label="Username"
                            type="text"
                            autoComplete="username"
                            placeholder="Enter your username"
                            className={inputStyle}
                            {...register("name", {
                                required: "Username is required",
                                validate: {
                                    checkUsername: value =>
                                        /^[a-zA-Z0-9_]{3,15}$/.test(value) ||
                                        "Username must be 3-15 characters (letters, numbers, underscores)"
                                }
                            })}
                        />

                        {errors.name && (
                            <p className="text-red-400 text-xs">
                                {errors.name.message}
                            </p>
                        )}

                    </div>

                    {/* Email */}
                    <div className="space-y-2">

                        <Inputbox
                            label="Email Address"
                            type="email"
                            autoComplete="email"
                            placeholder="Enter your email"
                            className={inputStyle}
                            {...register("email", {
                                required: "Email is required",
                                validate: value =>
                                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
                                    "Enter a valid email address"
                            })}
                        />

                        {errors.email && (
                            <p className="text-red-400 text-xs">
                                {errors.email.message}
                            </p>
                        )}

                    </div>
<div className="space-y-2 w-full">

    <div className="flex items-end gap-2 w-full">

        <div className="flex-1 min-w-0">
            <Inputbox
                label="Password"
                type={shows ? "password" : "text"}
                autoComplete="new-password"
                placeholder="Create a password"
                className={`${inputStyle} w-full`}
                {...register("password", {
                    required: "Password is required",
                    minLength: {
                        value: 8,
                        message: "Minimum 8 characters required"
                    }
                })}
            />
        </div>

        <Showbutton
            onClick={() => setshows(!shows)}
            show={shows}
            type="button"
            className="mb-1"
        />

    </div>

    {errors.password && (
        <p className="text-red-400 text-xs">
            {errors.password.message}
        </p>
    )}

</div>
                    <Cobutton
                        type="submit"
                        disabled={isSubmitting}
                        className="
                            w-full py-3.5
                            flex items-center justify-center
                            rounded-xl
                            accent-bg-90 text-white
                            font-semibold tracking-wide
                            shadow-lg shadow-blue-600/10
                            hover:accent-bg
                            hover:accent-shadow
                            dark:hover:accent-shadow
                            hover:-translate-y-0.5
                            active:scale-[0.98]
                            disabled:opacity-50
                            disabled:cursor-not-allowed
                            disabled:hover:translate-y-0 
                            transition-all duration-300
                    "
                    >
                        {isSubmitting ? "Creating Account..." : "Create Account"}
                    </Cobutton>

                </form>

                <div className="
                    mt-7 pt-6
                    border-t border-zinc-800
                    text-center
                ">
                    <p className="text-sm text-zinc-400 dark:text-gray-300 ">
                        By creating an account, you agree to use
                        VinGBlog responsibly.
                    </p>
                </div>

            </div>

        </div>
    );
}

export default SignIn;

import React from "react";
const HeroSection = () => {
    return (
        <div className="w-full flex flex-col items-center justify-center mt-6">
            <h1 className="text-3xl font-bold flex items-center justify-center mt-10">Get your Dream credit card Today!</h1>
            <div>
                <div className="flex flex-col items-center justify-center mt-10">
                    <h2>exclusive rewards cashback, and premium benefits await you</h2>
                    <button className="ml-4 bg-black text-white px-6 py-2 rounded-full hover:bg-green-400 transition duration-300">Apply Now - instant Approval</button>
                    <div className="grid grid-cols-4 gap-4 mt-10">
                        <div className="w-30 h-30 border rounded-sm flex justify-center items-center">welcome bonus</div>
                        <div className="w-30 h-30 border rounded-sm flex justify-center items-center">Zero annumal fee</div>
                        <div className="w-30 h-30 border rounded-sm flex justify-center items-center" >5% Cashback</div>
                        <div className="w-30 h-30 border rounded-sm flex justify-center items-center">100% Secure</div>
                    </div>
                </div>
                

                    
            </div>
        </div>
    )
}
export default HeroSection;
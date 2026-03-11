import React from "react";
export default function LanguageSwitcher({ lang , onToggle }) {
    return (
        <div onClick={onToggle} className="w-full flex justify-end mt-6">
            <button className="text-white text-lg font-medium hover:underline transition-all">
                {lang === 'ar' ? 'English' : 'عربي'}
            </button>
        </div>
    );
}
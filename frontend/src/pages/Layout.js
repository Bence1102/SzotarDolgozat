import React from "react";

const Layout = ({children}) => {
    return(
        <div className="min-h-screen bg-gray 50">
            <nav className="bg-gray-900 text white p-4 shadow-lg mb-6">
                <div className="container mx-auto flex justify-between items-center">
                    <span className="text-xl font-bold tracking-tight">Szótár</span>
                <div className="space-x-4">
                    <span className="text-gray-400 text-sm italic">Angol magyar Szótár</span>
                </div>
                </div>
            </nav>
            <main className="container mx-auto px-4 qpb-12">
                {children}
            </main>
            <footer className="bg-white border-t p-4 mt-auto tet-center text-gray-500 text-sm">
                &copy;2026 - Minden jog fentartva
            </footer>
        </div>
    );
};

export default Layout;
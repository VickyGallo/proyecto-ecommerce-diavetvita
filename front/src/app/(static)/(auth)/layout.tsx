import react, { FC } from "react";

interface LayoutMainAuthProps {
    children: React.ReactNode;
    }

    const LayoutMainAuth: FC<LayoutMainAuthProps> = ({ children }) => {
        return (
            <div>
                {/* <div className="flex min-h-screen">
                    <div className="flex flex-1 items-center justify-center bg-#efd298">
                        <div className="w-full max-w-md p-8 rounded-lg shadow-lg">
                            {children}
                        </div>
                    </div>
                    <div className="hidden md:flex flex-1 items-center justify-center bg-#efd298-100">
                        <img
                            src="https://ik.imagekit.io/adiiqr0k8/Diabetes/DiabetVita1.png?updatedAt=1752161868925"
                            alt="Logo"
                            className="max-w-xs items-center justify-center w-full h-auto object-contain"
                        />
                    </div>
                </div> */}
                <div>{children}</div>
            </div>
        );
    };

    export default LayoutMainAuth; 
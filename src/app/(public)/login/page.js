import ContentPage from "@/components/shared/ContentPage";

export const metadata = {
    title: "Login",
};

const LoginPage = () => {
    return (
        <ContentPage
            title="Welcome back."
            description="Account login will be available after our Better Auth authentication system is connected."
        />
    );
};

export default LoginPage;
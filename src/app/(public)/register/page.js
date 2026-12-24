import AuthPanel from "@/components/auth/AuthPanel";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata = {
    title: "Create Account",
    description:
        "Join OwnlineMart and discover exceptional digital products from independent creators.",
};

const RegisterPage = () => {
    return (
        <AuthPanel
            title="Create your account."
            description="Find your next creative resource and become part of our digital marketplace."
        >
            <RegisterForm />
        </AuthPanel>
    );
};

export default RegisterPage;
import AuthPanel from "@/components/auth/AuthPanel";
import RegisterForm from "@/components/auth/RegisterForm";

import { getSafeRedirect } from "@/lib/auth-navigation";

export const metadata = {
    title: "Create Account",
    description:
        "Join OwnlineMart and discover exceptional digital products from independent creators.",
};

const RegisterPage = async ({ searchParams }) => {
    const params = await searchParams;

    const destination = getSafeRedirect(params.next);

    return (
        <AuthPanel
            title="Create your account."
            description="Find your next creative resource and become part of our digital marketplace."
        >
            <RegisterForm destination={destination} />
        </AuthPanel>
    );
};

export default RegisterPage;
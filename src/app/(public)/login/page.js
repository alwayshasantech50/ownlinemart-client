import AuthPanel from "@/components/auth/AuthPanel";
import LoginForm from "@/components/auth/LoginForm";

import { getSafeRedirect } from "@/lib/auth-navigation";

export const metadata = {
    title: "Login",
    description:
        "Sign in to your OwnlineMart account and continue your creative journey.",
};

const LoginPage = async ({ searchParams }) => {
    const params = await searchParams;

    const destination = getSafeRedirect(params.next);

    let errorMessage = "";

    if (params.error === "account_not_linked") {
        errorMessage =
            "Please sign in using your original registration method.";
    } else if (params.error) {
        errorMessage =
            "Google authentication was unsuccessful. Please try again.";
    }

    return (
        <AuthPanel
            eyebrow="Welcome back"
            title="Good to see you again."
            description="Sign in to discover new digital products, manage purchases and continue your creative journey."
        >
            <LoginForm
                destination={destination}
                initialError={errorMessage}
            />
        </AuthPanel>
    );
};

export default LoginPage;
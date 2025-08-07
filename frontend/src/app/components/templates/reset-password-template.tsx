export function ResetPasswordEmailTemplate({
    email,
    resetUrl,
}: {
    email: string;
    resetUrl: string;
}) {
    return `
        <div style="font-family: sans-serif; color: #2d3748;">
            <h1 style="color: #48bb78;">Reset Password</h1>
            <p>Hello, ${email}</p>
            <p>Please click the link below to reset your password:</p>
            <a href="${resetUrl}" style="color: #48bb78; text-decoration: none;">Reset Password</a>
        </div>
    `;
}

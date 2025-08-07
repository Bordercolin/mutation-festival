export function ArtistAccountTemplate({
  email,
  password,
  loginUrl,
}: {
  email: string;
  password: string;
  loginUrl: string;
}) {
  return `
        <div style="font-family: sans-serif; color: #2d3748;">
            <h1 style="color: #48bb78;">Your artist account</h1>
            <p>Hello, <strong>${email}</strong></p>
            <p>Here is your artist account:</p>
            <ul>
                <li><strong>Email:</strong> ${email}</li>
                <li><strong>Password:</strong> ${password}</li>
            </ul>
            <p>Login <a href=${loginUrl}>here</a></p>
        </div>
    `;
}

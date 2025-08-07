import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <div className="absolute inset-0 -z-10">
        <Image
          src={"/assets/images/background.jpg"}
          alt="Background image"
          layout="fill" 
          objectFit="cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col items-center justify-center flex-1">
        {children}
      </div>
    </div>
  );
}

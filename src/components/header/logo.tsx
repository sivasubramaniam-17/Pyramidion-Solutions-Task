import Image from "next/image";

function Logo() {
  return (
    <div className="flex items-center gap-3" aria-hidden>
      <div className=" rounded-lg  flex items-center justify-center">
        <span className="sr-only">TeamCart logo</span>
     
        <Image src="/logo.png" alt="TeamCart logo" width={60} height={60} />
      </div>
      <span className="text-white font-semibold tracking-tight">TeamCart</span>
    </div>
  );
}

export default Logo;
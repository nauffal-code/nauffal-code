import Link from "next/dist/client/link";
import Image from "next/image";

export default function Jumbotron() {
  return (
    <div className="flex sm:justify-around justify-center sm:gap-0 gap-2 items-center h-[100vh] text-black">
      <div>
        <span className="md:text-3xl sm:text-xl text-base font-semibold">
          Hi! Nice to meet you
        </span>
        <p className="md:text-2xl sm:text-base text-sm sm:mt-2 mt-1">
          Welcome to my websites
        </p>
        <Link href="/about" className="main-btn md:text-2xl! sm:text-base!">
          Let&apos;s get to know each other!
        </Link>
      </div>
      <Image
        className="md:w-[300px]! sm:w-[150px]! w-[75px]!"
        src="/images/logo/nobg/sm-logo-nobg.png"
        alt="logo"
        width={100}
        height={100}
      />
    </div>
  );
}

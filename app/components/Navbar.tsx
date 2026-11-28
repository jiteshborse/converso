"use client";

import { SignInButton, Show, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import NavItems from "@/app/components/NavItems";
import { useNavigation } from "./NavigationProvider";

const Navbar = () => {
  const { navigate } = useNavigation();

  const handleLogoClick = () => {
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div
        onClick={handleLogoClick}
        className="flex items-center gap-2.5 cursor-pointer"
      >
        <Image
          src="/images/logo.svg"
          alt="logo"
          width={46}
          height={44}
          priority
          className="object-contain"
        />
      </div>
      <div className="flex items-center gap-8">
        <NavItems />
        <Show when="signed-out">
          <SignInButton>
            <button className="btn-signin">Sign In</button>
          </SignInButton>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </div>
    </nav>
  );
};

export default Navbar;

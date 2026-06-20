import { MenuIcon } from "lucide-react";
import Image from "next/image";

import { Button } from "./ui/button";

const Header = () => {
  return (
    <header className="flex items-center justify-between bg-background px-5 py-7">
      <Image src="/logo.svg" alt="aparatus logo" width={91} height={24}/>
      <Button variant="outline" size="icon">
        <MenuIcon/>
      </Button>
    </header>
  );
};

export default Header;
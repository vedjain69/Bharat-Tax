//This is a server side componeent where we won't add the front end logic.

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Herosection from "@/components/herosection"

export default function Home() {
  return (
    <div className="mt-40">
      <Herosection/>
    </div>
  );
}

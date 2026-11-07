/* eslint-disable prettier/prettier */
import Benefitis from "./benefitis";
import Mission from "./mission";
import Process from "./process";

export default function Infos() {
  return (
    <div className="flex h-full w-full justify-center">
      <div className="relative h-full w-full border-x border-zinc-400/30 bg-[#1B1B1B] pt-16 shadow-lg sm:pt-20 md:w-[71.8vw] md:pt-[120px]">
        <div className="mb-16 px-4 sm:mb-[115px] md:px-0">
          <Mission />
        </div>
        <Benefitis />
        <Process />
      </div>
    </div>
  );
}

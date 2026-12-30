import type { ReactNode } from "react";

type SectionTitleProps = {
<<<<<<< HEAD
 children: ReactNode;
};

function SectionTitle({ children }: SectionTitleProps) {
 return (
  <h3 className="text-headline-md font-normal [&_strong]:font-extrabold">
   {children}
  </h3>
 );
=======
  children: ReactNode;
};

function SectionTitle({ children }: SectionTitleProps) {
  return (
    <h3 className="text-headline-md font-normal [&_strong]:font-extrabold">
      {children}
    </h3>
  );
>>>>>>> d89c56153a5cc2737e5b1a6f9943dd368d535231
}

export default SectionTitle;

import React from "react";
import { Button, IconButton } from "@material-tailwind/react";
import { ArrowRightIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";

export function Pagination({
  pages,
  handlePageNumber,
}: {
  pages: number[];
  handlePageNumber: (page: number) => void;
}) {
  const [active, setActive] = React.useState(1);
  const getItemProps = (index) =>
    ({
      variant: active === index ? "filled" : "text",
      color: "gray",
      onClick: () => {
        setActive(index);
        handlePageNumber(index);
      },
      className: "rounded-full",
    }) as any;

  const next = () => {
    if (active === pages.length) return;
    handlePageNumber(active + 1);
    setActive(active + 1);
  };

  const prev = () => {
    if (active === 1) return;
    handlePageNumber(active - 1);
    setActive(active - 1);
  };

  return (
    <div className="flex items-center gap-4">
      <Button
        variant="text"
        className="flex items-center gap-2 rounded-full"
        onClick={prev}
        disabled={active === 1}
      >
        <ArrowLeftIcon strokeWidth={2} className="h-4 w-4" /> Previous
      </Button>
      <div className="flex items-center justify-center gap-3">
        {pages.length < 10
          ? pages.map((page, idx) => (
              <IconButton key={idx} {...getItemProps(idx + 1)}>
                {idx + 1}
              </IconButton>
            ))
          : pages.map((page, idx) => (
              <IconButton key={idx} {...getItemProps(idx + 1)}>
                {idx + 1}
              </IconButton>
            ))}
      </div>
      <Button
        variant="text"
        className="flex items-center gap-2 rounded-full"
        onClick={next}
        disabled={active === pages.length}
      >
        Next
        <ArrowRightIcon strokeWidth={2} className="h-4 w-4" />
      </Button>
    </div>
  );
}

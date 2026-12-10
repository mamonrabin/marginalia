/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import React from "react";

type BookCardProps = {
  book: any;
  onSelect: (book: any) => void;
};

const BookCard = ({ book, onSelect }: BookCardProps) => {
  return (
    <div className="group w-full">
      {/* BOOK COVER */}
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl bg-[#EBE3D6] p-5 sm:p-7">
        <Image
          src={typeof book.cover === "string" ? book.cover : book.cover.src}
          width={500}
          height={500}
          alt={book.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* BOOK DETAILS */}
      <div className="mt-3 space-y-1">
        <h3 className="font-serif text-base text-[#29251f] sm:text-xl">
          {book.title}
        </h3>

        <p className="text-xs text-[#858078] sm:text-sm">
          {book.author}
        </p>

        {/* PRICE */}
        <p className="pt-1 text-sm text-[#29251f]">
          From ${book.price.toFixed(2)}
        </p>

        {/* BUTTONS */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <button
            onClick={() => onSelect(book)}
            className="rounded-full border border-[#c9c3b8] px-3 py-2 text-[11px] text-[#38332d] transition hover:bg-[#29251f] hover:text-white sm:px-4 sm:text-xs"
          >
            First line
          </button>

          <button
            onClick={() => onSelect(book)}
            className="rounded-full bg-[#29251f] px-3 py-2 text-[11px] text-white transition hover:bg-[#51483d] sm:px-4 sm:text-xs"
          >
            Formats
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
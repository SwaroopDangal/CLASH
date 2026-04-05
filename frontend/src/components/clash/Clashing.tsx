"use client";
import { getImageUrl } from "@/lib/utils";
import Image from "next/image";
import React, { useState } from "react";
import CountUp from "react-countup";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";

const Clashing = ({ clash }: { clash: clashType }) => {
  const [clashComments, setClashComments] = useState(clash?.clashComment);
  const [clashItems, setClashItems] = useState(clash?.clashItems);
  const [comment, setComment] = useState("");
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {};
  return (
    <div className="mt-10">
      <div className="flex flex-wrap lg:flex-nowrap justify-between items-center">
        {clashItems &&
          clashItems.length > 0 &&
          clashItems.map((item, index) => {
            return (
              <>
                {/* First Block */}
                <div className="w-full lg:w-125 flex justify-center items-center flex-col">
                  <div className="w-full flex justify-center items-center  p-2 h-75">
                    <Image
                      src={getImageUrl(item.image)}
                      width={500}
                      height={500}
                      alt="preview-1"
                      className="w-full h-75 object-contain rounded-xl"
                    />
                  </div>
                  <CountUp
                    start={0}
                    end={Number(item.count)}
                    duration={0.5}
                    className="text-5xl font-extrabold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
                  />
                </div>

                {/* VS Block */}
                {index % 2 === 0 && (
                  <div className="flex w-full lg:w-auto justify-center items-center">
                    <h1 className="text-7xl font-extrabold bg-linear-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
                      VS
                    </h1>
                  </div>
                )}
              </>
            );
          })}
      </div>

      <form className="mt-4 w-full" onSubmit={handleSubmit}>
        <Textarea
          placeholder="Type your suggestions 😊"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <Button className="w-full mt-2">Submit comment</Button>
      </form>

      {/* Display comments */}

      <div className="mt-4">
        {clashComments &&
          clashComments.length > 0 &&
          clashComments.map((item, index) => (
            <div
              className="w-full md:w-150 rounded-lg p-4 bg-muted mb-4"
              key={index}
            >
              <p className="font-bold">{item.comment}</p>
              <p>{new Date(item.createdAt).toDateString()}</p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Clashing;

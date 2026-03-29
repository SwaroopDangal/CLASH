import Navbar from "@/components/base/Navbar";
import AddClash from "@/components/clash/AddClash";
import React from "react";
import { authOptions, CustomSession } from "../api/auth/[...nextauth]/options";
import { getServerSession } from "next-auth";

const page = async () => {
  const session: CustomSession | null = await getServerSession(authOptions);
  return (
    <div>
      <Navbar />
      <div className="text-end mt-4">
        <AddClash user={session?.user!} />
      </div>
    </div>
  );
};

export default page;

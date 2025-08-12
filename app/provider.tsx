"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import { UserDetailContext } from "@/context/UserDetailContext";

export type UserDetail = {
  name: string;
  email: string;
  credits: number;
};

function Provider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, isSignedIn } = useUser();
  const [userDetail, setUserDetail] = useState<any>();
  useEffect(() => {
    if (user && isSignedIn) {
      CreateNewUser();
    }
  }, [isSignedIn, user?.id]);
  const CreateNewUser = async () => {
    try {
      const ans = await axios.post("/api/users");
      setUserDetail(ans.data);
      console.log(ans.data);
    } catch (err) {
      console.error("Failed to create user:", err);
    }
  };
  return (
    <div>
      <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
        {children}
      </UserDetailContext.Provider>
    </div>
  );
}

export default Provider;

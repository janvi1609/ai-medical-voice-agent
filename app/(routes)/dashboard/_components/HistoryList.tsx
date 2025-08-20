"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import React, { useState } from "react";
import AddSessionDialog from "./AddSessionDialog";

function HistoryList() {
  const [historyList, setHistoryList] = useState([]);
  return (
    <div>
      {historyList.length == 0 ? (
        <div className="flex flex-col items-center justify-center p-7 border-2 border-dashed rounded-2xl mt-10">
          <Image
            src={"/medical-assistance.png"}
            alt=""
            width={100}
            height={100}
          ></Image>
          <h2 className="font-bold text-2xl mt-2">No recent consultations</h2>
          <p>It looks like you haven't consulted any doctor</p>
          <AddSessionDialog />
        </div>
      ) : (
        <div>List</div>
      )}
    </div>
  );
}

export default HistoryList;

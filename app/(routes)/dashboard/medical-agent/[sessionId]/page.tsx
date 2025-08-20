"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { use } from "react";

function MedicalVoiceAgent() {
  const { sessionId } = useParams();
  use(() => {
    sessionId && GetSessionDetails();
  }, [sessionId]);
  const GetSessionDetails = async () => {
    const result = await axios.get(`/api/session-chat?sessionId=${sessionId}`);
    console.log("Session Details:", result.data);
  };
  return <div>{sessionId}</div>;
}

export default MedicalVoiceAgent;

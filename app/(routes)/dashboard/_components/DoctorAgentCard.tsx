import { Button } from "@/components/ui/button";
import { IconArrowRight } from "@tabler/icons-react";
import Image from "next/image";
import React from "react";

type DoctorAgent = {
  id: number;
  specialist: string;
  description: string;
  image: string;
  agentPrompt: string;
};
type props = {
  doctorAgent: DoctorAgent;
};

function DoctorAgentCard({ doctorAgent }: props) {
  return (
    <div className="border rounded-2xl p-4 mt-5 bg-gray-50 hover:shadow-lg transition-shadow">
      <Image
        src={doctorAgent.image}
        alt={doctorAgent.specialist}
        width={100}
        height={100}
        className="w-full h-[250px] object-cover"
      />
      <h2 className="font-bold mt-1">{doctorAgent.specialist}</h2>
      <p className="line-clamp-2 text-sm">{doctorAgent.description}</p>
      <Button className="my-2 w-full">
        Consult <IconArrowRight />
      </Button>
    </div>
  );
}

export default DoctorAgentCard;

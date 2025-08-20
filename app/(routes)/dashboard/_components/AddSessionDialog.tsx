"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { DialogClose } from "@radix-ui/react-dialog";
import { ArrowRightIcon } from "lucide-react";

function AddSessionDialog() {
  const [note, setNote] = useState<String>();
  return (
    <Dialog>
      <DialogTrigger>
        <Button className="mt-3">+ Start a consultation</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add basic detials</DialogTitle>
          <DialogDescription asChild>
            <div>
              <h2>Add symptoms or any other details</h2>
              <Textarea
                placeholder="Describe your symptoms or any other details you want to share with the doctor"
                className="mt-2 h-[200px]"
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>
            {" "}
            <Button variant="outline">Cancel</Button>
          </DialogClose>

          <Button disabled={!note}>
            Next <ArrowRightIcon />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddSessionDialog;

"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CalendarIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "sonner";
import axios, { AxiosError } from "axios";
import { CLASH_URL } from "@/lib/apiEndpoints";
import { clearCache } from "@/actions/commonActions";

const EditClash = ({
  token,
  clash,
  open,
  setOpen,
}: {
  token: string;
  clash: clashType;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = React.useState<Date | null>(
    new Date(clash.expire_at),
  );

  const [clashData, setClashData] = useState<ClashFormType>({
    title: clash.title,
    description: clash.description,
  });
  const [errors, setErrors] = useState<ClashFormErrorType>({});

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", clashData?.title ?? "");
      formData.append("description", clashData?.description ?? "");
      formData.append("expire_at", date?.toISOString() ?? "");
      if (image) formData.append("image", image);

      const { data } = await axios.put(`${CLASH_URL}/${clash.id}`, formData, {
        headers: {
          Authorization: token,
        },
      });
      setLoading(false);
      if (data?.message) {
        setClashData({});
        setDate(null);
        setImage(null);
        await clearCache("/dashboard");
        toast.success(data?.message);
        setOpen(false);
      }
    } catch (error: any) {
      console.log("The error is ", error);
      setLoading(false);
      if (error instanceof AxiosError) {
        if (error.response?.status === 422) {
          setErrors(error.response?.data?.errors);
        }
      } else {
        toast.error("Something went wrong.please try again!");
      }
    }
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Edit Clash</Button>
      </DialogTrigger>
      <DialogContent
        onInteractOutside={(e) => e.preventDefault()}
        className="xl:max-h-[95vh] overflow-y-auto"
      >
        <DialogHeader>
          <DialogTitle>Edit Clash</DialogTitle>
        </DialogHeader>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="Title" className="text-gray-700">
              Title
            </Label>
            <Input
              placeholder="Type clash title"
              value={clashData?.title ?? ""}
              onChange={(e) =>
                setClashData({ ...clashData, title: e.target.value })
              }
              className="focus:ring-purple-400"
            />
            <span className="text-red-500">{errors?.title}</span>
          </div>
          <div className="space-y-2">
            <Label htmlFor="Description" className="text-gray-700">
              Description
            </Label>
            <Textarea
              placeholder="Type clash description"
              value={clashData?.description ?? ""}
              onChange={(e) =>
                setClashData({ ...clashData, description: e.target.value })
              }
              className="focus:ring-purple-400"
            />
            <span className="text-red-500">{errors?.description}</span>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name" className="text-gray-700">
              Image
            </Label>
            <Input
              type="file"
              onChange={handleImage}
              placeholder="Type clash name"
              className="focus:ring-purple-400"
            />
            <span className="text-red-500">{errors?.image}</span>
          </div>
          <div className="space-y-2">
            <Label className="text-gray-700">Choose Expiry date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal focus:ring-purple-400",
                    !date && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? date.toDateString() : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date ?? new Date()}
                  onSelect={(date) => setDate(date!)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <span className="text-red-500">{errors?.expire_at}</span>
          </div>
          <div className="pt-2">
            <Button className="w-full" disabled={loading}>
              {loading ? "Processing.." : "Submit"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditClash;

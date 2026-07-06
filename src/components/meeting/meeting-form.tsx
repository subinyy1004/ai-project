"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { X, Clock, Type } from "lucide-react";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  title: z.string().min(1, "회의 제목을 입력해 주세요"),
  duration: z.number().min(1, "회의 길이를 선택해 주세요"),
});

type FormData = z.infer<typeof formSchema>;

interface MeetingFormProps {
  onNext: () => void;
}

export function MeetingForm({ onNext }: MeetingFormProps) {
  const setCreateMeetingInput = useAppStore((s) => s.setCreateMeetingInput);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      title: "",
      duration: undefined,
    },
  });

  const selectedDuration = watch("duration");
  const durations = [15, 30, 45, 60];

  const onSubmit = (data: FormData) => {
    setCreateMeetingInput(data);
    onNext();
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-neutral-900">
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
        <h1 className="text-lg font-semibold">회의 만들기</h1>
        <button
          onClick={() => router.push("/calendar")}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1">
        <div className="flex-1 px-4 py-6 space-y-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
              <Type size={16} />
              회의 제목
            </label>
            <input
              type="text"
              placeholder="회의 제목을 입력하세요"
              {...register("title")}
              className={`w-full h-12 px-4 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-base outline-none focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-neutral-400 ${
                errors.title ? "ring-2 ring-danger/50" : ""
              }`}
              autoFocus
            />
            {errors.title && (
              <p className="text-xs text-danger mt-1">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
              <Clock size={16} />
              회의 길이
            </label>
            <div className="grid grid-cols-4 gap-2">
              {durations.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setValue("duration", d, { shouldValidate: true })}
                  className={`h-12 rounded-xl text-sm font-medium transition-all ${
                    selectedDuration === d
                      ? "bg-primary text-white shadow-soft"
                      : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                  }`}
                >
                  {d}분
                </button>
              ))}
            </div>
            {errors.duration && (
              <p className="text-xs text-danger mt-1">{errors.duration.message}</p>
            )}
          </div>
        </div>

        <div className="px-4 py-3 border-t border-neutral-200 dark:border-neutral-800">
          <Button
            type="submit"
            fullWidth
            size="lg"
            disabled={!isValid}
          >
            다음
          </Button>
        </div>
      </form>
    </div>
  );
}

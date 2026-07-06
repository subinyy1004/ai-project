"use client";

import { useAppStore } from "@/lib/store";
import { MeetingForm } from "@/components/meeting/meeting-form";
import { AttendeeSelect } from "@/components/meeting/attendee-select";
import { RecommendationList } from "@/components/meeting/recommendation-list";
import { RecommendationDetail } from "@/components/meeting/recommendation-detail";
import { MeetingConfirmation } from "@/components/meeting/meeting-confirmation";
import { AnimatePresence, motion } from "framer-motion";

export default function CreateMeetingPage() {
  const creationStep = useAppStore((s) => s.creationStep);
  const nextStep = useAppStore((s) => s.nextStep);
  const prevStep = useAppStore((s) => s.prevStep);

  const renderStep = () => {
    switch (creationStep) {
      case "form":
        return <MeetingForm onNext={nextStep} />;
      case "attendees":
        return <AttendeeSelect onNext={nextStep} onBack={prevStep} />;
      case "recommendation":
        return <RecommendationList onNext={nextStep} onBack={prevStep} />;
      case "detail":
        return <RecommendationDetail onNext={nextStep} onBack={prevStep} />;
      case "confirmation":
        return <MeetingConfirmation onBack={prevStep} />;
      default:
        return <MeetingForm onNext={nextStep} />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={creationStep}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -30 }}
        transition={{ duration: 0.2 }}
        className="min-h-screen"
      >
        {renderStep()}
      </motion.div>
    </AnimatePresence>
  );
}

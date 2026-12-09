"use client";

// What sits over the sky, in turn: the name dialog, then the ask addressed to that name, then — once
// they've accepted — the thank-you with its fireworks.

import { useState } from "react";
import { DateAsk } from "@/components/date-ask";
import { DateThanks } from "@/components/date-thanks";
import { JoinDialog } from "@/components/join-dialog";

export function DateFlow() {
  const [name, setName] = useState<string | null>(null);
  const [accepted, setAccepted] = useState(false);

  if (!name) return <JoinDialog onContinue={setName} />;
  if (accepted) return <DateThanks name={name} />;
  return <DateAsk name={name} onAccept={() => setAccepted(true)} />;
}

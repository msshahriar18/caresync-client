"use server"

import { protectedMutation } from "@/lib/core/server"
import type { Doctor } from "@/lib/types/doctor"

export type ChatMessage = { role: "user" | "assistant"; content: string }

export type AssistantReply = {
  reply: string
  recommendedDepartment: string
  urgency: "normal" | "emergency"
  doctors: Doctor[]
  disclaimer: string
}

export const askHealthAssistant = async (messages: ChatMessage[]) =>
  protectedMutation<AssistantReply>("/api/ai/chat", "POST", { messages })

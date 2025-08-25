import { MailtrapClient } from "mailtrap"

export const getMailtrapClient = () => {
  if (!process.env.MAILTRAP_TOKEN) {
    throw new Error("MAILTRAP_TOKEN is missing from environment variables")
  }

  return new MailtrapClient({
    token: process.env.MAILTRAP_TOKEN
  })
}

export const sender = {
  email: "hello@demomailtrap.co",
  name: "Mailtrap Test"
}

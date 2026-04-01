import { useRef } from "react"

export const formatPhone = (phone: string) => { //Not in use
  return phone.replace(/\d+/g, '');
}

export const updateLogs = (logs: string[], log: string) => {
  logs.push(log)
  return
}
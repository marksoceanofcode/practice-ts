import { useState, useRef } from "react"
import { Inter } from "next/font/google";
import { LogContainer } from "@/components/LogContainer"
import { updateLogs } from "../utils/helpers"
import { showPassByRefAndValue } from "../utils/passByValueReference"

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  const [logs, setLogs ]= useState<string[]>([])

  function btnRunScriptClick() {
    showPassByRefAndValue(setLogs)
  }

  return (
    <main
      className={`flex flex-col items-center justify-center mx-auto ${inter.className}`}
    >
      <div className="mt-16 max-w-6xl w-full">
        <button id="btnRunScript" onClick={btnRunScriptClick} className="bg-blue-500 rounded px-4 py-2 text-white">
          Run Script
        </button>
        <LogContainer
          id="logContainer"
          logs={logs}
        />
      </div>
      
    </main>
  );
}

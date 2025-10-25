"use client";
import CodeDisplay from "@/components/CodeDisplay";
import { useRef } from "react";

const dialogSource = `<dialog id="dialog">
  <h1>Hello 👋</h1>
  <p>This is a modern dialog!</p>
  <button onclick="dialog.close()">Close</button>
</dialog>
<button onclick="dialog.showModal()">Open Dialog</button>`;

export default function DialogDemo() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openDialog = () => dialogRef.current?.showModal();
  const closeDialog = () => dialogRef.current?.close();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 px-4">
      <h2 className="text-white text-3xl font-bold mb-6 text-center drop-shadow-lg">
        Modern Dialog Demo
      </h2>

      <button
        onClick={openDialog}
        className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:-translate-y-1 hover:shadow-2xl transition"
      >
        Open Dialog
      </button>

      <div className="mt-10 w-full max-w-md">
        <CodeDisplay code={dialogSource} title="HTML" />
      </div>

      {/* Dialog */}
      <dialog
        ref={dialogRef}
        className="rounded-2xl p-0 border-none shadow-2xl overflow-hidden w-[90%] max-w-md"
        onClick={(e) => {
          const rect = dialogRef.current?.getBoundingClientRect();
          if (
            rect &&
            (e.clientX < rect.left ||
              e.clientX > rect.right ||
              e.clientY < rect.top ||
              e.clientY > rect.bottom)
          ) {
            closeDialog();
          }
        }}
      >
        <div className="bg-white p-10 flex flex-col items-center text-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent mb-4">
            Hello! 👋
          </h1>
          <p className="text-gray-600 mb-6 text-lg">
            This is a modern styled dialog component.
          </p>
          <button
            onClick={closeDialog}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-full font-semibold shadow-md hover:scale-105 transition"
          >
            Close
          </button>
        </div>
      </dialog>
    </div>
  );
}

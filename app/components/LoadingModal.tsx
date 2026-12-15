"use client";
import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { ClipLoader } from "react-spinners";

const LoadingModal = () => {
  return (
    <Transition.Root show as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={() => {}}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-lilac-50/70 backdrop-blur-[2px]" />
        </Transition.Child>
        <div className="fixed inset-0 z-10 grid place-items-center p-4">
          <Dialog.Panel className="grid place-items-center rounded-full bg-white p-4 shadow-row">
            <Dialog.Title className="sr-only">Loading</Dialog.Title>
            <ClipLoader size={32} color="#4A1F73" />
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition.Root>
  );
};

export default LoadingModal;

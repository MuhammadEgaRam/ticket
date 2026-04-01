"use client";

import { faX } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useRouter } from "next/navigation";

type DeleteBlockProps = {
  id: string;
};

const DeleteBlock = ({ id }: DeleteBlockProps) => {

  const route = useRouter();

  const deleteTicket = async () => {
    const res = await fetch(`http://localhost:3000/api/Tickets/${id}`, {
      method: "DELETE"
    });
    if (res.ok) {
      route.refresh();
    }
  };

  return (
    <FontAwesomeIcon icon={faX} className="text-red-400 hover:cursor-pointer hover:text-red-200" onClick={deleteTicket} />
  )
}

export default DeleteBlock

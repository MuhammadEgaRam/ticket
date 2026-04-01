import TicketForm from "@/app/(component)/TicketForm";

const getTicketById = async (id) => {
  try {
    const res = await fetch(`http://localhost:3000/api/Tickets/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch topic");
    }

    return res.json();
  } catch (error) {
    console.log(error);
    return null;
  }
};

const TicketPage = async ({ params }) => {
  const resolvedParams = await params;
  const EDITMODE = resolvedParams.id !== "new";
  let updateTicketData = {
    _id: "new",
  };

  if (EDITMODE) {
    const ticketData = await getTicketById(resolvedParams.id);

    if (!ticketData?.foundTicket) {
      return <div className="p-5">Ticket tidak ditemukan.</div>;
    }

    updateTicketData = ticketData.foundTicket;
  }

  return <TicketForm ticket={updateTicketData} />;
};

export default TicketPage;
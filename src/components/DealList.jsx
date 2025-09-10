import React from "react";
import DealCard from "./DealCard";

const DealList = ({ deals }) => (
  <div>
    {deals.map((deal) => (
      <DealCard key={deal.id} deal={deal} />
    ))}
  </div>
);

export default DealList;

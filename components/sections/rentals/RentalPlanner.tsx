"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Download } from "lucide-react";

const setups = [
  {name:"Gaming PC",art:"pc",copy:"LAN nights and PC tournaments",items:["Desktop and display","Keyboard, mouse and headset","Power and display cables"]},
  {name:"Console Kit",art:"console",copy:"Private parties and local multiplayer",items:["Console and display","Two controllers","Power and HDMI cables"]},
  {name:"Racing Simulator",art:"sim",copy:"Time trials and racing events",items:["Cockpit seat and display","Wheel and pedals","Mounting frame and cables"]},
];

export default function RentalPlanner() {
  const [choice, choose]=useState(0);
  const [quantity,setQuantity]=useState(1);
  const [days,setDays]=useState(1);
  const setup=setups[choice];

  function downloadBrief() {
    const text=["Nexus Arena rental brief",`Setup: ${setup.name}`,`Quantity: ${quantity}`,`Days: ${days}`,"Included:",...setup.items,"","Planning document. Stock, delivery and pricing require confirmation."].join("\n");
    const url=URL.createObjectURL(new Blob([text],{type:"text/plain"}));
    const link=document.createElement("a");
    link.href=url;
    link.download="nexus-rental-brief.txt";
    link.click();
    window.setTimeout(()=>URL.revokeObjectURL(url),1000);
  }

  return <section className="subsection" aria-labelledby="rental-planner-title">
    <header className="club-section-head"><div><p className="club-kicker">Equipment</p><h2 id="rental-planner-title">Choose a rental setup.</h2></div></header>
    <div className="rental-catalog">{setups.map((item,i)=><button type="button" key={item.name} aria-pressed={choice===i} onClick={()=>choose(i)}>
      <span className="club-play-photo"><Image src={`/art/club-${item.art}.webp`} fill alt="" quality={92} sizes="(max-width: 720px) 94vw, 31vw"/></span>
      <span className="rental-choice"><strong>{item.name}</strong><small>{item.copy}</small></span>
    </button>)}</div>
    <div className="rental-configurator">
      <div><p className="club-kicker">What’s included</p><h3>{setup.name}</h3>
        <ul className="rental-includes">{setup.items.map(item=><li key={item}><Check size={16}/>{item}</li>)}</ul>
      </div>
      <div className="rental-controls">
        <div className="two-grid"><label>Quantity<select value={quantity} onChange={e=>setQuantity(Number(e.target.value))}>{[1,2,3,4,5,6,8,10,12].map(value=><option key={value}>{value}</option>)}</select></label><label>Days<select value={days} onChange={e=>setDays(Number(e.target.value))}>{[1,2,3,4,5,6,7].map(value=><option key={value}>{value}</option>)}</select></label></div>
        <p className="rental-summary" role="status">{setup.name} · {quantity} {quantity===1?"unit":"units"} · {days} {days===1?"day":"days"}</p>
        <button type="button" className="button button-primary" onClick={downloadBrief}>Download brief <Download size={16}/></button>
      </div>
    </div>
  </section>;
}

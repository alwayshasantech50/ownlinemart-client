"use client";

import { useState } from "react";

import { authClient } from "@/lib/auth-client";

import CompareTray from "@/components/comparison/CompareTray";

import AIBuddyChat from "./AIBuddyChat";

const FloatingTools = () => {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <div className={chatOpen ? "hidden" : "contents"}>
        <CompareTray />
      </div>

      <AIBuddyChat open={chatOpen} onOpenChange={setChatOpen} />
    </>
  );
};

const FloatingMarketplaceTools = () => {
  const { data: session } = authClient.useSession();

  const accountKey = session?.user?.id || "guest";

  return <FloatingTools key={accountKey} />;
};

export default FloatingMarketplaceTools;

"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";

const CHAT_CONFIG = {
  url: "https://app-ai.sav.gov.vn/chatwidget/chat",
  token: "sk-bdvagdfgahdftyfghcvghac653671253768hjvcg56r173ehu77984312kj23423fvbbhvghafduyghi78",
  workflowId: "e4e370e6-1a05-4622-bfd3-4d7d2a16bc8c",
  agentIds:
    "a0da5604-7f6b-4be5-a540-cda936014db1,c75efc83-e171-4da0-bcf9-affdff2c90ca,2ceeada0-615e-467d-a765-7c4f91a05b6b,bd52346a-2306-426e-9d48-0b513338ccf4",
};

const getDomSnapshot = () => ({
  html: document.documentElement.outerHTML,
  url: location.href,
  title: document.title,
  timestamp: Date.now(),
  userAgent: navigator.userAgent,
  viewport: { width: window.innerWidth, height: window.innerHeight },
});

const SimpleChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "GET_DOM" && event.data?.source === "igot-chat-iframe") {
        const domSnapshot = getDomSnapshot();
        if (iframeRef.current?.contentWindow) {
          iframeRef.current.contentWindow.postMessage(
            {
              type: "DOM_SNAPSHOT_RESPONSE",
              source: "embed-script",
              timestamp: Date.now(),
              dom: domSnapshot,
            },
            event.origin,
          );
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const openChat = () => setIsOpen(true);
  const closeChat = () => setIsOpen(false);

  return (
    <>
      {!isOpen ? (
        <button
          onClick={openChat}
          className="fixed bottom-6 right-6 z-9999 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-linear-to-br from-[#4f8e62] via-[#387338] to-[#2d5a2a] text-white shadow-xl transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#a7f3d0]"
          title="Mở trợ lý ảo"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      ) : null}

      <div
        className={`pointer-events-none fixed inset-0 z-10000 flex justify-end ${
          isOpen ? "opacity-100" : "opacity-0"
        } transition-opacity duration-200`}
      >
        {isOpen ? (
          <div className="pointer-events-auto flex h-full w-full max-w-[700px] flex-col border border-slate-200 bg-white/95 shadow-2xl backdrop-blur-sm">
            <div className="flex w-full items-center justify-between p-2">
              <div>
                
                <p className="text-base font-semibold text-[#2f855a]">Hỏi đáp với AI</p>
              </div>
              <button
                onClick={closeChat}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-[#387338] hover:text-[#387338]"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1">
              <iframe
                ref={iframeRef}
                src={`${CHAT_CONFIG.url}?bearerToken=${CHAT_CONFIG.token}&workflowId=${CHAT_CONFIG.workflowId}&agentIds=${CHAT_CONFIG.agentIds}`}
                id="igot-chat-iframe"
                title="IGOT Chat Widget"
                className="h-full w-full rounded-lg border border-slate-100"
                allow="microphone; camera"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                onLoad={() => {
                  if (iframeRef.current?.contentWindow) {
                    iframeRef.current.contentWindow.postMessage(
                      {
                        type: "WIDGET_INIT",
                        source: "embed-script",
                        timestamp: Date.now(),
                        config: {
                          url: location.href,
                          title: document.title,
                          userAgent: navigator.userAgent,
                        },
                      },
                      new URL(CHAT_CONFIG.url).origin,
                    );
                  }
                }}
              />
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
};

export default SimpleChatWidget;
